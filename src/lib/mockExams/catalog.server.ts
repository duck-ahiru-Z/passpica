import 'server-only';
import roundKeys from '@/src/data/mock-exams/keys.json';
import type { AnswerRound, PublicRound } from './scoring';
import { toPublicRound } from './scoring';
import { isMockRoundPublished } from './availability';

type RoundWithPdfs = AnswerRound & { pdfs: PublicRound['pdfs'] };

const rounds = roundKeys as RoundWithPdfs[];
export type MockRoundListing = {
  id: string;
  round: number;
  marks: number;
  published: boolean;
};

export function listMockRounds(): MockRoundListing[] {
  return rounds.map(({ id, round, marks }) => ({
    id,
    round,
    marks,
    published: isMockRoundPublished(id),
  }));
}

export function getMockRound(roundId: string): RoundWithPdfs | undefined {
  if (!isMockRoundPublished(roundId)) return undefined;
  return rounds.find((round) => round.id === roundId);
}

export function getPublicMockRound(roundId: string): PublicRound | undefined {
  const round = getMockRound(roundId);
  return round ? toPublicRound(round) : undefined;
}
