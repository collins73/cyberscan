export const MONTHS_BACK = 6;
export const SEVERITIES = ['critical', 'high', 'medium', 'low'];

// Last N month keys ("YYYY-MM"), oldest first, ending with the current month
export function monthKeys(n = MONTHS_BACK) {
  const now = new Date();
  return Array.from({ length: n }, (_, i) => {
    const d = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - (n - 1 - i), 1));
    return d.toISOString().slice(0, 7);
  });
}

export function reportStart() {
  return `${monthKeys()[0]}-01T00:00:00Z`;
}

export function monthLabel(key, short = false) {
  const [y, m] = key.split('-');
  return new Date(Date.UTC(+y, +m - 1, 1)).toLocaleString('en-US', {
    month: short ? 'short' : 'long',
    ...(short ? {} : { year: 'numeric' }),
    timeZone: 'UTC',
  });
}

// Combines per-month score aggregates and scan findings into one entry per project
export function buildReport({ rows, scans, projects }) {
  const names = Object.fromEntries(projects.map(p => [p.id, p.name]));
  const byProject = {};
  const project = (pid, fallbackName) => (byProject[pid || ''] ??= {
    id: pid || '',
    name: names[pid] || fallbackName || 'Unassigned scans',
    months: {},
  });
  const month = (p, key) => (p.months[key] ??= {
    scans: 0, avgScore: null, total: 0, critical: 0, high: 0, medium: 0, low: 0,
  });

  rows.forEach(r => {
    const m = month(project(r.project_id), r.created_date.slice(0, 7));
    m.scans = r.count;
    m.avgScore = r.avg_overall_score == null ? null : Math.round(r.avg_overall_score);
  });

  scans.forEach(s => {
    const m = month(project(s.project_id, s.project_name), s.created_date.slice(0, 7));
    (s.vulnerabilities || []).forEach(v => {
      if (SEVERITIES.includes(v.severity)) m[v.severity] += 1;
      m.total += 1;
    });
  });

  return Object.values(byProject).sort((a, b) => a.name.localeCompare(b.name));
}

// Most recent month before `key` that has scans, for month-over-month comparison
export function previousMonth(project, key) {
  const keys = monthKeys().filter(k => k < key && project.months[k]?.scans);
  return keys.length ? project.months[keys[keys.length - 1]] : null;
}