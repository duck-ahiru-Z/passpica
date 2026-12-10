import 'server-only';
import roundKeys from '@/src/data/mock-exams/keys.json';
import type { AnswerRound, PublicRound } from './scoring';
import { toPublicRound } from './scoring';

type RoundWithPdfs = AnswerRound & { pdfs: PublicRound['pdfs'] };

const rounds = roundKeys as RoundWithPdfs[];

export function listMockRounds(): PublicRound[] {
  return rounds.map(toPublicRound);
}

export function getMockRound(roundId: string): RoundWithPdfs | undefined {
  return rounds.find((round) => round.id === roundId);
}

export function getPublicMockRound(roundId: string): PublicRound | undefined {
  const round = getMockRound(roundId);
  return round ? toPublicRound(round) : undefined;
}
