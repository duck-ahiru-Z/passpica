import 'server-only';
import type { NeonQueryFunction } from '@neondatabase/serverless';

type Sql = NeonQueryFunction<false, false>;

export async function getMockStatistics(sql: Sql, roundId: string, version: string) {
  const rows = await sql`
    SELECT
      count(*)::integer AS count,
      coalesce(array_agg(total_score), ARRAY[]::integer[]) AS scores
    FROM mock_exam_attempts
    WHERE round_id = ${roundId}
      AND version = ${version}
  `;
  const count = Number(rows[0]?.count ?? 0);
  if (count < 10) return { count };

  const scores = (rows[0].scores as number[]).sort((a, b) => a - b);
  const middle = Math.floor(scores.length / 2);
  const median = scores.length % 2 === 0
    ? (scores[middle - 1] + scores[middle]) / 2
    : scores[middle];

  return { count, median };
}
