import { createFeedbackAdminToken, expiredFeedbackAdminCookie, feedbackAdminCookie, isFeedbackAdminConfigured, verifyFeedbackAdminPassword } from '@/src/lib/mockExams/feedbackAuth.server';
import { allowFeedbackRequest } from '@/src/lib/mockExams/feedbackRateLimit.server';

function json(data: unknown, status = 200, headers?: HeadersInit) {
  return Response.json(data, { status, headers: { 'Cache-Control': 'no-store', ...Object.fromEntries(new Headers(headers).entries()) } });
}

export async function POST(request: Request) {
  if (!request.headers.get('content-type')?.toLowerCase().includes('application/json')) return json({ error: 'json_required' }, 415);
  if (!isFeedbackAdminConfigured()) return json({ error: 'admin_password_not_configured' }, 503);
  const allowed = await allowFeedbackRequest(request, 'admin', 10);
  if (allowed === null) return json({ error: 'storage_unavailable' }, 503);
  if (!allowed) return json({ error: 'rate_limited' }, 429);
  let body: unknown;
  try { body = await request.json(); } catch { return json({ error: 'invalid_json' }, 400); }
  const password = body && typeof body === 'object' && 'password' in body ? (body as { password?: unknown }).password : undefined;
  if (typeof password !== 'string' || password.length > 256 || !verifyFeedbackAdminPassword(password)) {
    return json({ error: 'invalid_password' }, 401);
  }
  const headers = new Headers();
  headers.append('Set-Cookie', feedbackAdminCookie(createFeedbackAdminToken(), process.env.NODE_ENV === 'production'));
  return json({ authenticated: true }, 200, headers);
}

export async function DELETE() {
  const headers = new Headers();
  headers.append('Set-Cookie', expiredFeedbackAdminCookie(process.env.NODE_ENV === 'production'));
  return json({ loggedOut: true }, 200, headers);
}
