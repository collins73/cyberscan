import { createClientFromRequest } from 'npm:@base44/sdk@0.8.31';

const RETENTION_DAYS = 30;

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);

    // Admins only (the scheduled workflow runs as an admin)
    const user = await base44.auth.me().catch((e) => (e.status === 401 ? null : Promise.reject(e)));
    if (!user) return Response.json({ error: 'Unauthorized' }, { status: 401 });
    if (user.role !== 'admin') return Response.json({ error: 'Forbidden' }, { status: 403 });

    const cutoff = new Date(Date.now() - RETENTION_DAYS * 24 * 60 * 60 * 1000).toISOString();
    const query = { created_date: { $lt: cutoff } };

    // Find scans being purged so related metrics can be removed too
    const oldScans = await base44.asServiceRole.entities.CodeScan.filter(query, 'created_date', 500);
    const scanIds = oldScans.map(s => s.id);

    let metricsDeleted = 0;
    if (scanIds.length > 0) {
      const m = await base44.asServiceRole.entities.VulnerabilityMetric.deleteMany({ scan_id: { $in: scanIds }, created_date: { $lt: cutoff } });
      metricsDeleted = m?.deleted_count ?? 0;
    }

    const scans = await base44.asServiceRole.entities.CodeScan.deleteMany(query);
    const apiScans = await base44.asServiceRole.entities.ScanRecord.deleteMany(query);

    return Response.json({
      success: true,
      cutoff,
      code_scans_deleted: scans?.deleted_count ?? 0,
      api_scan_records_deleted: apiScans?.deleted_count ?? 0,
      metrics_deleted: metricsDeleted
    });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
});