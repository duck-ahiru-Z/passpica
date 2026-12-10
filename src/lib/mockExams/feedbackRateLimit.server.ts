import 'server-only';
import { createHmac } from 'node:crypto';
import { getMockDatabase } from './database.server';

export async function allowFeedbackRequest(request: Request, scope: 'submit' | 'admin', limit: number): Promise<boolean | null> {
  const database = getMockDatabase();
  const secret = process.env.DATABASE_URL;
  const sourceIp = request.headers.get('x-real-ip');
  if (!database || !secret || !sourceIp) return null;
  const ipHash = createHmac('sha256', secret).update('mock-feedback:' + scope + ':' + sourceIp).digest('hex');

  try {
    await database`DELETE FROM mock_exam_rate_limits WHERE window_started_at < now() - interval '48 hours'`;
    const rows = await database`
      WITH allowed AS (
        INSERT INTO mock_exam_rate_limits (ip_hash, window_started_at, request_count)
        VALUES (${ipHash}, now(), 1)
        ON CONFLICT (ip_hash) DO UPDATE
          SET window_started_at = CASE
                WHEN mock_exam_rate_limits.window_started_at <= now() - interval '1 hour' THEN now()
                ELSE mock_exam_rate_limits.window_started_at
              END,
              request_count = CASE
                WHEN mock_exam_rate_limits.window_started_at <= now() - interval '1 hour' THEN 1
                ELSE mock_exam_rate_limits.request_count + 1
              END
          WHERE mock_exam_rate_limits.window_started_at <= now() - interval '1 hour'
             OR mock_exam_rate_limits.request_count < ${limit}
        RETURNING 1
      )
      SELECT EXISTS (SELECT 1 FROM allowed) AS allowed
    ` as Array<{ allowed: boolean }>;
    return rows[0]?.allowed ?? false;
  } catch {
    return null;
  }
}