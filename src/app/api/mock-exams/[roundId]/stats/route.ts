export async function GET() {
  return Response.json({ error: 'statistics_private' }, { status: 404, headers: { 'Cache-Control': 'no-store' } });
}
