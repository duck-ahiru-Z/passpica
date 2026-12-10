import 'server-only';
import { createHmac, timingSafeEqual } from 'node:crypto';

export const MOCK_FEEDBACK_COOKIE = 'passpica_mock_feedback_admin';
const SESSION_SECONDS = 8 * 60 * 60;

function secret() {
  return process.env.MOCK_FEEDBACK_ADMIN_PASSWORD ?? '';
}

export function isFeedbackAdminConfigured() {
  return secret().length >= 16;
}

export function verifyFeedbackAdminPassword(password: string) {
  const configured = secret();
  if (configured.length < 16) return false;
  const actual = createHmac('sha256', 'passpica-admin-password-check').update(password).digest();
  const expected = createHmac('sha256', 'passpica-admin-password-check').update(configured).digest();
  return timingSafeEqual(actual, expected);
}

function sign(expiresAt: number) {
  return createHmac('sha256', secret()).update(`feedback-admin:${expiresAt}`).digest('hex');
}

export function createFeedbackAdminToken() {
  const expiresAt = Math.floor(Date.now() / 1000) + SESSION_SECONDS;
  return `${expiresAt}.${sign(expiresAt)}`;
}

export function verifyFeedbackAdminToken(token: string | undefined) {
  if (!token || !isFeedbackAdminConfigured()) return false;
  const [expiryText, signature] = token.split('.');
  const expiresAt = Number(expiryText);
  if (!Number.isInteger(expiresAt) || expiresAt <= Math.floor(Date.now() / 1000) || !signature) return false;
  const expected = Buffer.from(sign(expiresAt), 'hex');
  let supplied: Buffer;
  try { supplied = Buffer.from(signature, 'hex'); } catch { return false; }
  return supplied.length === expected.length && timingSafeEqual(supplied, expected);
}

export function isFeedbackAdminRequest(request: Request) {
  const cookie = request.headers.get('cookie') ?? '';
  const entry = cookie.split(';').map((value) => value.trim()).find((value) => value.startsWith(`${MOCK_FEEDBACK_COOKIE}=`));
  if (!entry) return false;
  try { return verifyFeedbackAdminToken(decodeURIComponent(entry.slice(MOCK_FEEDBACK_COOKIE.length + 1))); } catch { return false; }
}

export function feedbackAdminCookie(token: string, secure: boolean) {
  return `${MOCK_FEEDBACK_COOKIE}=${encodeURIComponent(token)}; Path=/api/mock-feedback; Max-Age=${SESSION_SECONDS}; HttpOnly; SameSite=Strict${secure ? '; Secure' : ''}`;
}

export function expiredFeedbackAdminCookie(secure: boolean) {
  return `${MOCK_FEEDBACK_COOKIE}=; Path=/api/mock-feedback; Max-Age=0; HttpOnly; SameSite=Strict${secure ? '; Secure' : ''}`;
}
