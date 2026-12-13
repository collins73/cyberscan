import { createClientFromRequest } from 'npm:@base44/sdk@0.8.54';
import { secrets, waitUntil } from 'base44:runtime';
import { canUseAI, TRIAL_DAYS } from '../../shared/subscriptions.ts';
import { parseRepo, githubHeaders, getRepoInfo, resolveBranch, fetchRepoFiles, runScanJob } from '../../shared/repoScan.ts';

const MAX_PER_RUN = 3;
const SCHEDULED_MAX_FILES = 30;

function nextRunFrom(frequency, from) {
  const d = new Date(from);
  if (frequency === 'hourly') d.setHours(d.getHours() + 1);
  else if (frequency === 'weekly') d.setDate(d.getDate() + 7);
  else if (frequency === 'monthly') d.setMonth(d.getMonth() + 1);
  else d.setDate(d.getDate() + 1);
  return d.toISOString();
}

// Runs one due schedule as its owner would: plan check, GitHub access, then the shared scan job.
async function runSchedule(base44, schedule) {
  const db = base44.asServiceRole.entities;
  const fail = (message) => db.ScheduledScan.update(schedule.id, { last_status: 'failed', last_message: message });
  try {
    const owner = await db.User.get(schedule.created_by_id).catch(() => null);
    if (!owner) return await fail('The owner of this schedule could not be found.');
    if (!(await canUseAI(base44, owner))) return await fail(`The ${TRIAL_DAYS}-day free trial has ended. Upgrade to keep running scheduled scans.`);

    const parsed = parseRepo(schedule.target);
    if (!parsed) return await fail('Invalid GitHub repository URL.');
    const { owner: repoOwner, repo } = parsed;

    // A scheduled run has no signed-in user. Public repositories are read anonymously;
    // only admin-owned schedules may use the app's shared GitHub token (same rule as manual scans).
    let token = null;
    let info = await getRepoInfo(repoOwner, repo, githubHeaders(null)).catch(() => null);
    if (!info || info.private) {
      if (owner.role !== 'admin') {
        return await fail('This repository is private or could not be reached. Private repositories can only be scheduled by an admin; scan it manually from Code Scan.');
      }
      token = secrets.get('GITHUB_TOKEN') || null;
      if (!token) return await fail('No GitHub token is configured for private repositories.');
      info = await getRepoInfo(repoOwner, repo, githubHeaders(token));
    }
    const headers = githubHeaders(token);

    const branch = await resolveBranch(repoOwner, repo, (schedule.branch || '').trim() || null, headers);
    const allFiles = await fetchRepoFiles(repoOwner, repo, branch, token);
    if (allFiles.length === 0) return await fail(`No scannable source-code files found on branch "${branch}".`);

    const scan = await db.CodeScan.create({
      file_name: `${repoOwner}/${repo}`,
      language: 'Multi-language Repository',
      code_snippet: `Repository: ${schedule.target}\nBranch: ${branch}\nScheduled scan: ${schedule.name}`,
      vulnerabilities: [],
      overall_score: 0,
      status: 'running',
      status_message: `Scanning up to ${SCHEDULED_MAX_FILES} files...`,
      project_id: schedule.project_id || null,
      project_name: schedule.project_name || null,
    });
    await db.ScheduledScan.update(schedule.id, { last_scan_id: scan.id });

    await runScanJob({
      base44, entities: db, owner: repoOwner, repo, repoUrl: schedule.target, branch, token,
      allFiles, maxFiles: SCHEDULED_MAX_FILES, scanId: scan.id,
      onDone: (r) => db.ScheduledScan.update(schedule.id, r.status === 'completed'
        ? { last_status: 'completed', last_vuln_count: r.vulnCount, last_score: r.score, last_message: r.message }
        : { last_status: 'failed', last_message: r.message }),
    });
  } catch (e) {
    await fail(e.message || 'Scheduled scan failed.').catch(() => {});
  }
}

export default async function (req) {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me().catch((e) => (e.status === 401 ? null : Promise.reject(e)));
    if (!user) return Response.json({ error: 'Unauthorized' }, { status: 401 });
    if (user.role !== 'admin') return Response.json({ error: 'Forbidden' }, { status: 403 });

    const now = new Date();
    const enabled = await base44.asServiceRole.entities.ScheduledScan.filter({ enabled: true }, '-created_date', 200);
    const due = enabled
      .filter((s) => (s.target_type || 'repository') === 'repository')
      .filter((s) => !s.next_run || new Date(s.next_run) <= now)
      .slice(0, MAX_PER_RUN);

    // Claim each run first so the next tick never starts it twice.
    for (const s of due) {
      await base44.asServiceRole.entities.ScheduledScan.update(s.id, {
        last_run: now.toISOString(),
        next_run: nextRunFrom(s.frequency, now),
        total_runs: (s.total_runs || 0) + 1,
        last_status: 'running',
        last_message: '',
      });
    }

    waitUntil(Promise.allSettled(due.map((s) => runSchedule(base44, s))));
    return Response.json({ started: due.length, ids: due.map((s) => s.id) });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}