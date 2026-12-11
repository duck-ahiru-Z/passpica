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
  if (version !== round.version) {
    return Response.json({ error: 'invalid_version_or_score' }, { status: 400 });
  }

  const database = getMockDatabase();
  if (!database) {
    return Response.json({ available: false, reason: 'database_not_configured' }, { headers: { 'Cache-Control': 'no-store' } });
  }
  try {
    const statistics = await getMockStatistics(database, round.id, round.version);
    return Response.json({ available: true, ...statistics }, {
      headers: { 'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=300' },
    });
  } catch {
    return Response.json({ available: false, reason: 'database_unavailable' }, { headers: { 'Cache-Control': 'no-store' } });
  }
}
