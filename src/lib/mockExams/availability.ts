const publishedRoundIds = new Set(['round01']);

export function isMockRoundPublished(roundId: string): boolean {
  return publishedRoundIds.has(roundId);
}
