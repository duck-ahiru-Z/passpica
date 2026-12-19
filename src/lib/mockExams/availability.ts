const publishedRoundIds = new Set(['round01', 'round02', 'round03']);

export function isMockRoundPublished(roundId: string): boolean {
  return publishedRoundIds.has(roundId);
}
