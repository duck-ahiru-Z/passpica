import { getMockDatabase } from '@/src/lib/mockExams/database.server';

export const runtime = 'nodejs';
const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export async function DELETE(request: Request) {
  if (!request.headers.get('content-type')?.toLowerCase().includes('application/json')) {
    return Response.json({ error: 'json_required' }, { status: 415 });
  }
  if (Number(request.headers.get('content-length') ?? 0) > 1024) {
    return Response.json({ error: 'request_too_large' }, { status: 413 });
  }
  let body: unknown;
  try {
    const text = await request.text();
    if (new TextEncoder().encode(text).byteLength > 1024) return Response.json({ error: 'request_too_large' }, { status: 413 });
    body = JSON.parse(text);
  } catch {
    return Response.json({ error: 'invalid_json' }, { status: 400 });
  }
  if (!body || typeof body !== 'object' || typeof (body as { anonymousId?: unknown }).anonymousId !== 'string') {
    return Response.json({ error: 'anonymous_id_required' }, { status: 400 });
  }
  const anonymousId = (body as { anonymousId: string }).anonymousId;
  if (!UUID_PATTERN.test(anonymousId)) return Response.json({ error: 'invalid_anonymous_id' }, { status: 400 });

  const database = getMockDatabase();
  if (!database) return Response.json({ deleted: false, reason: 'database_not_configured' }, { status: 503 });
  try {
    const rows = await database`
      DELETE FROM mock_exam_attempts
      WHERE anonymous_id = ${anonymousId}::uuid
      RETURNING round_id
    ` as Array<{ round_id: string }>;
    return Response.json({ deleted: true, records: rows.length }, { headers: { 'Cache-Control': 'no-store' } });
  } catch {
    return Response.json({ deleted: false, reason: 'database_unavailable' }, { status: 503 });
  }
}
