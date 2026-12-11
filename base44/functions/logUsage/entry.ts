import { createClientFromRequest } from 'npm:@base44/sdk@0.8.54';

// Admin-only: usage is logged server-side by the scan functions themselves.
Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me().catch((e) => (e.status === 401 ? null : Promise.reject(e)));
    if (!user) return Response.json({ error: 'Unauthorized' }, { status: 401 });
    if (user.role !== 'admin') return Response.json({ error: 'Forbidden' }, { status: 403 });

    const { api_key_id, scan_id, endpoint, response_status } = await req.json().catch(() => ({}));
    if (!api_key_id) return Response.json({ error: 'api_key_id is required' }, { status: 400 });

    const record = await base44.asServiceRole.entities.UsageLog.create({
      api_key_id,
      scan_id: scan_id || '',
      endpoint: endpoint || '',
      response_status: response_status || 200
    });

    return Response.json({ logged: true, id: record.id });
  } catch (e) {
    return Response.json({ error_code: 'SERVER_ERROR', message: String(e) }, { status: 500 });
  }
});