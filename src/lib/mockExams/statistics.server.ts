import 'server-only';
import type { NeonQueryFunction } from '@neondatabase/serverless';
import { scoreSummary } from './scoring';

type Sql = NeonQueryFunction<false, false>;

export async function getMockStatistics(sql: Sql, roundId: string, version: string, score: number | null) {
  const rows = await sql`
    WITH expired AS (
      DELETE FROM mock_exam_attempts
      WHERE submitted_at < now() - interval '12 months'
    )
    SELECT
      count(*)::integer AS count,
      coalesce(array_agg(total_score), ARRAY[]::integer[]) AS scores,
      coalesce(jsonb_agg(section_scores), '[]'::jsonb) AS sections
    FROM mock_exam_attempts
    WHERE round_id = ${roundId}
      AND version = ${version}
      AND submitted_at >= now() - interval '12 months'
  `;
  const count = Number(rows[0]?.count ?? 0);
  if (count < 10) return { count, detailed: false as const };

  const scores = rows[0].scores as number[];
  const summary = scoreSummary(scores, score);
  if (!summary) return { count, detailed: false as const };

  const sectionTotals = new Map<string, { points: number; sum: number }>();
  for (const sectionScore of rows[0].sections as Record<string, number>[]) {
    for (const [sectionId, value] of Object.entries(sectionScore)) {
      const current = sectionTotals.get(sectionId) ?? { points: 0, sum: 0 };
      current.points += Number(value);
      current.sum += 1;
      sectionTotals.set(sectionId, current);
    }
  }

  return {
    count,
    detailed: true as const,
    average: summary.average,
    median: summary.median,
    minimum: summary.minimum,
    maximum: summary.maximum,
    standardDeviation: summary.standardDeviation,
    distribution: summary.distribution,
    ...('rank' in summary ? { rank: summary.rank, upperPercent: summary.upperPercent, deviation: summary.deviation } : {}),
    sections: Array.from(sectionTotals, ([id, item]) => ({ id, average: item.points / item.sum })),
  };
}
