import { createHmac } from 'node:crypto';
import { getMockDatabase } from '@/src/lib/mockExams/database.server';
import { getMockRound } from '@/src/lib/mockExams/catalog.server';
import { normalizeAnswers, scoreAnswers } from '@/src/lib/mockExams/scoring';

export const runtime = 'nodejs';

const MAX_BODY_BYTES = 32_768;
const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

function json(data: unknown, status = 200) {
  return Response.json(data, { status, headers: { 'Cache-Control': 'no-store' } });
}

export async function POST(request: Request, context: { params: Promise<{ roundId: string }> }) {
  const { roundId } = await context.params;
  const round = getMockRound(roundId);
  if (!round) return json({ error: 'round_not_found' }, 404);
  if (!request.headers.get('content-type')?.toLowerCase().includes('application/json')) {
    return json({ error: 'json_required' }, 415);
  }
  const contentLength = Number(request.headers.get('content-length') ?? 0);
  if (contentLength > MAX_BODY_BYTES) return json({ error: 'request_too_large' }, 413);

  let body: unknown;
  try {
    const text = await request.text();
    if (new TextEncoder().encode(text).byteLength > MAX_BODY_BYTES) return json({ error: 'request_too_large' }, 413);
    body = JSON.parse(text);
  } catch {
    return json({ error: 'invalid_json' }, 400);
  }
  if (!body || typeof body !== 'object' || Array.isArray(body)) return json({ error: 'invalid_body' }, 400);
  const record = body as Record<string, unknown>;
  if (record.version !== round.version || typeof record.participate !== 'boolean') return json({ error: 'invalid_version_or_consent' }, 400);
  const answers = normalizeAnswers(record.answers, round);
  if (!answers) return json({ error: 'invalid_answers' }, 400);
  if (record.participate && (typeof record.anonymousId !== 'string' || !UUID_PATTERN.test(record.anonymousId))) {
    return json({ error: 'anonymous_id_required' }, 400);
  }

  const score = scoreAnswers(round, answers);
  let participation: 'not-consented' | 'unavailable' | 'saved' | 'duplicate' | 'rate-limited' | 'error' = 'not-consented';

  if (record.participate) {
    const database = getMockDatabase();
    if (!database) {
      participation = 'unavailable';
    } else {
      try {
        const sourceIp = request.headers.get('x-real-ip') ?? 'unknown';
        const ipHash = createHmac('sha256', process.env.DATABASE_URL!).update(sourceIp).digest('hex');
        const sectionScores = Object.fromEntries(score.sections.map((section) => [section.id, section.score]));
        await database`DELETE FROM mock_exam_attempts WHERE submitted_at < now() - interval '12 months'`;
        await database`DELETE FROM mock_exam_rate_limits WHERE window_started_at < now() - interval '48 hours'`;
        const result = await database`
          WITH allowed_request AS (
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
                 OR mock_exam_rate_limits.request_count < 20
            RETURNING 1
          ), inserted_attempt AS (
            INSERT INTO mock_exam_attempts (anonymous_id, round_id, version, answers, total_score, section_scores)
            SELECT ${record.anonymousId as string}::uuid, ${round.id}, ${round.version}, ${JSON.stringify(answers)}::jsonb,
              ${score.total}, ${JSON.stringify(sectionScores)}::jsonb
            FROM allowed_request
            ON CONFLICT (anonymous_id, round_id, version) DO NOTHING
            RETURNING 1
          )
          SELECT
            EXISTS (SELECT 1 FROM allowed_request) AS allowed,
            EXISTS (SELECT 1 FROM inserted_attempt) AS inserted
        ` as Array<{ allowed: boolean; inserted: boolean }>;
        if (!result[0]?.allowed) participation = 'rate-limited';
        else participation = result[0]?.inserted ? 'saved' : 'duplicate';
      } catch {
        participation = 'error';
      }
    }
  }

  return json({ score, participation });
}
