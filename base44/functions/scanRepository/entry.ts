import { createClientFromRequest } from 'npm:@base44/sdk@0.8.31';
import { canUseAI, TRIAL_DAYS } from '../../shared/subscriptions.ts';
import { parseRepo, githubHeaders, resolveBranch, fetchRepoFiles, runScanJob } from '../../shared/repoScan.ts';

const MAX_FILES_LIMIT = 80;

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me();
    if (!user) {
      return Response.json({ error: 'Unauthorized' }, { status: 401 });
    }

    if (!(await canUseAI(base44, user))) {
      return Response.json({ error: `Your ${TRIAL_DAYS}-day free trial has ended. Upgrade to keep using AI features.` }, { status: 403 });
    }

    const body = await req.json();
    const { repoUrl, projectId, projectName } = body;
    const maxFiles = Math.min(Math.max(Number(body.maxFiles) || 30, 1), MAX_FILES_LIMIT);
    // Treat empty/whitespace branch as "auto-detect" so we use the repo's default branch
    const requestedBranch = (body.branch || '').trim() || null;

    if (!repoUrl) {
      return Response.json({ error: 'repoUrl is required' }, { status: 400 });
    }

    const parsed = parseRepo(repoUrl);
    if (!parsed) {
      return Response.json({ error: 'Invalid GitHub repository URL' }, { status: 400 });
    }
    const { owner, repo } = parsed;

    // Prefer the current app user's own GitHub OAuth connection; fall back to the shared token
    let token = null;
    try {
      const conn = await base44.asServiceRole.connectors.getCurrentAppUserConnection('69e6ef79b8560c81acb30cf1');
      if (conn?.accessToken) token = conn.accessToken;
    } catch (_) { /* user has not connected their GitHub account */ }
    // The shared token belongs to the app owner: only admins may fall back to it
    if (!token && user.role === 'admin') token = Deno.env.get('GITHUB_TOKEN');
    if (!token) {
      return Response.json({ error: 'No GitHub access available. Connect your GitHub account to scan repositories.' }, { status: 500 });
    }

    // --- Quick validation (runs fast, so genuine errors return immediately) ---
    const branch = await resolveBranch(owner, repo, requestedBranch, githubHeaders(token));
    const allFiles = await fetchRepoFiles(owner, repo, branch, token);

    if (allFiles.length === 0) {
      return Response.json({ error: `No scannable source-code files found in ${owner}/${repo} on branch "${branch}". The repository may only contain non-code files.` }, { status: 400 });
    }

    // --- Create a pending scan record and kick off the heavy work in the background ---
    const repoName = `${owner}/${repo}`;
    const pendingScan = await base44.entities.CodeScan.create({
      file_name: repoName,
      language: 'Multi-language Repository',
      code_snippet: `Repository: ${repoUrl}\nBranch: ${branch}`,
      vulnerabilities: [],
      overall_score: 0,
      status: 'running',
      status_message: `Scanning up to ${maxFiles} files...`,
      project_id: projectId || null,
      project_name: projectName || null
    });

    // Run the analysis without awaiting — the response returns immediately,
    // and the job keeps running in the background, updating the scan record.
    runScanJob({ base44, entities: base44.entities, owner, repo, repoUrl, branch, token, allFiles, maxFiles, scanId: pendingScan.id })
      .catch(err => console.error('Background scan job error:', err?.message));

    return Response.json({
      success: true,
      scanId: pendingScan.id,
      status: 'running',
      branch,
      totalFiles: allFiles.length
    });

  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
});