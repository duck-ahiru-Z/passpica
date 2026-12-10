import { getMockDatabase } from '@/src/lib/mockExams/database.server';
import { getMockRound } from '@/src/lib/mockExams/catalog.server';
import { getMockStatistics } from '@/src/lib/mockExams/statistics.server';

export const runtime = 'nodejs';

export async function GET(request: Request, context: { params: Promise<{ roundId: string }> }) {
  const { roundId } = await context.params;
  const round = getMockRound(roundId);
  if (!round) return Response.json({ error: 'round_not_found' }, { status: 404 });

  const url = new URL(request.url);
  const version = url.searchParams.get('version');
  const scoreParam = url.searchParams.get('score');
  const score = scoreParam === null ? null : Number(scoreParam);
  if (version !== round.version || (score !== null && (!Number.isInteger(score) || score < 0 || score > 100))) {
    return Response.json({ error: 'invalid_version_or_score' }, { status: 400 });
  }

  const database = getMockDatabase();
  if (!database) {
    return Response.json({ available: false, reason: 'database_not_configured' }, { headers: { 'Cache-Control': 'no-store' } });
  }
  try {
    const statistics = await getMockStatistics(database, round.id, round.version, score);
    return Response.json({ available: true, ...statistics }, {
      headers: { 'Cache-Control': score === null ? 'public, s-maxage=60, stale-while-revalidate=300' : 'no-store' },
    });
  } catch {
    return Response.json({ available: false, reason: 'database_unavailable' }, { headers: { 'Cache-Control': 'no-store' } });
  }
}
