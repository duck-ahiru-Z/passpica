import { getMockDatabase } from '@/src/lib/mockExams/database.server';
import { isFeedbackAdminRequest } from '@/src/lib/mockExams/feedbackAuth.server';

export const runtime = 'nodejs';

function json(data: unknown, status = 200) {
  return Response.json(data, { status, headers: { 'Cache-Control': 'no-store' } });
}

export async function POST(request: Request) {
  if (!request.headers.get('content-type')?.toLowerCase().includes('application/json')) return json({ error: 'json_required' }, 415);
  const contentLength = Number(request.headers.get('content-length') ?? 0);
  if (contentLength > 8_192) return json({ error: 'request_too_large' }, 413);
  let body: unknown;
  try { body = await request.json(); } catch { return json({ error: 'invalid_json' }, 400); }
  if (!body || typeof body !== 'object' || Array.isArray(body)) return json({ error: 'invalid_body' }, 400);
  const record = body as Record<string, unknown>;
  if (typeof record.website === 'string' && record.website.trim()) return json({ submitted: true });
  if (typeof record.message !== 'string') return json({ error: 'message_required' }, 400);
  const message = record.message.trim();
  if (!message || message.length > 2_000) return json({ error: 'invalid_message' }, 400);

  const database = getMockDatabase();
  if (!database) return json({ error: 'storage_unavailable' }, 503);
  try {
    await database`INSERT INTO mock_exam_feedback (message) VALUES (${message})`;
    return json({ submitted: true });
  } catch {
    return json({ error: 'storage_unavailable' }, 503);
  }
}

export async function GET(request: Request) {
  if (!isFeedbackAdminRequest(request)) return json({ error: 'unauthorized' }, 401);
  const database = getMockDatabase();
  if (!database) return json({ error: 'storage_unavailable' }, 503);
  try {
    const rows = await database`
      SELECT id::text, message, submitted_at
      FROM mock_exam_feedback
      ORDER BY submitted_at DESC
      LIMIT 500
    `;
    return json({ items: rows });
  } catch {
    return json({ error: 'storage_unavailable' }, 503);
  }
}

export async function DELETE(request: Request) {
  if (!isFeedbackAdminRequest(request)) return json({ error: 'unauthorized' }, 401);
  let body: unknown;
  try { body = await request.json(); } catch { return json({ error: 'invalid_json' }, 400); }
  const id = body && typeof body === 'object' && 'id' in body ? (body as { id?: unknown }).id : undefined;
  if (typeof id !== 'string' || !/^[0-9a-f-]{36}$/i.test(id)) return json({ error: 'invalid_id' }, 400);
  const database = getMockDatabase();
  if (!database) return json({ error: 'storage_unavailable' }, 503);
  try {
    await database`DELETE FROM mock_exam_feedback WHERE id = ${id}::uuid`;
    return json({ deleted: true });
  } catch {
    return json({ error: 'storage_unavailable' }, 503);
  }
}
