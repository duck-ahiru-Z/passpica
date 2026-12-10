export type AnswerUnit = {
  slots: string[];
  answer: string;
  points: number;
};

export type AnswerSection = {
  id: string;
  label: string;
  units: AnswerUnit[];
};

export type AnswerRound = {
  id: string;
  round: number;
  version: string;
  marks: number;
  sections: AnswerSection[];
};

export type ScoreUnit = {
  id: string;
  slots: string[];
  response: string;
  answer: string;
  points: number;
  earnedPoints: number;
  status: 'correct' | 'wrong' | 'unanswered' | 'incomplete';
};

export type ScoreSection = {
  id: string;
  label: string;
  score: number;
  points: number;
  units: ScoreUnit[];
};

export type MockScore = {
  roundId: string;
  version: string;
  total: number;
  points: number;
  markCount: number;
  answeredCount: number;
  sections: ScoreSection[];
};

export const MARK_PATTERN = /^[0-9a-f]$/;

export function normalizeMark(value: unknown): string | null {
  if (value === undefined || value === null || value === '') return '';
  if (typeof value !== 'string') return null;
  const normalized = value.normalize('NFKC').trim().toLowerCase();
  return MARK_PATTERN.test(normalized) ? normalized : null;
}

export function normalizeAnswers(input: unknown, round: AnswerRound): Record<string, string> | null {
  if (!input || typeof input !== 'object' || Array.isArray(input)) return null;
  const record = input as Record<string, unknown>;
  const allowedSlots = new Set(round.sections.flatMap((section) => section.units.flatMap((unit) => unit.slots)));
  if (Object.keys(record).some((slot) => !allowedSlots.has(slot))) return null;

  const answers: Record<string, string> = {};
  for (const slot of allowedSlots) {
    const value = normalizeMark(record[slot]);
    if (value === null) return null;
    answers[slot] = value;
  }
  return answers;
}

export function scoreAnswers(round: AnswerRound, answers: Record<string, string>): MockScore {
  let total = 0;
  let markCount = 0;
  let answeredCount = 0;
  const sections = round.sections.map((section): ScoreSection => {
    let sectionScore = 0;
    const units = section.units.map((unit, index): ScoreUnit => {
      const response = unit.slots.map((slot) => answers[slot] ?? '').join('');
      const answered = unit.slots.filter((slot) => (answers[slot] ?? '') !== '').length;
      markCount += unit.slots.length;
      answeredCount += answered;
      let status: ScoreUnit['status'];
      if (answered === 0) status = 'unanswered';
      else if (answered !== unit.slots.length) status = 'incomplete';
      else if (response === unit.answer) status = 'correct';
      else status = 'wrong';

      const earnedPoints = status === 'correct' ? unit.points : 0;
      sectionScore += earnedPoints;
      return {
        id: `${section.id}-${index + 1}`,
        slots: [...unit.slots],
        response,
        answer: unit.answer,
        points: unit.points,
        earnedPoints,
        status,
      };
    });
    total += sectionScore;
    return {
      id: section.id,
      label: section.label,
      score: sectionScore,
      points: units.reduce((sum, unit) => sum + unit.points, 0),
      units,
    };
  });

  return {
    roundId: round.id,
    version: round.version,
    total,
    points: sections.reduce((sum, section) => sum + section.points, 0),
    markCount,
    answeredCount,
    sections,
  };
}

export type PublicRound = {
  id: string;
  round: number;
  version: string;
  marks: number;
  sections: Array<{ id: string; label: string; slots: string[] }>;
  pdfs: { exam: string; marks: string; answers: string };
};

export function toPublicRound(round: AnswerRound & { pdfs: PublicRound['pdfs'] }): PublicRound {
  return {
    id: round.id,
    round: round.round,
    version: round.version,
    marks: round.marks,
    sections: round.sections.map((section) => ({
      id: section.id,
      label: section.label,
      slots: section.units.flatMap((unit) => unit.slots),
    })),
    pdfs: { ...round.pdfs },
  };
}

export function scoreSummary(stats: number[], score?: number | null) {
  if (stats.length < 10) return null;
  const sorted = [...stats].sort((a, b) => a - b);
  const sum = sorted.reduce((total, value) => total + value, 0);
  const average = sum / sorted.length;
  const middle = Math.floor(sorted.length / 2);
  const median = sorted.length % 2 === 0
    ? (sorted[middle - 1] + sorted[middle]) / 2
    : sorted[middle];
  const standardDeviation = Math.sqrt(sorted.reduce((total, value) => total + (value - average) ** 2, 0) / sorted.length);
  const distribution = Array.from({ length: 11 }, (_, bucket) => ({
    label: bucket === 10 ? '100点' : `${bucket * 10}〜${bucket * 10 + 9}点`,
    count: sorted.filter((value) => bucket === 10 ? value === 100 : value >= bucket * 10 && value < bucket * 10 + 10).length,
  }));
  const summary = {
    count: sorted.length,
    average,
    median,
    minimum: sorted[0],
    maximum: sorted[sorted.length - 1],
    standardDeviation,
    distribution,
  };
  if (score === undefined || score === null) return summary;
  const higher = sorted.filter((value) => value > score).length;
  return {
    ...summary,
    rank: 1 + higher,
    upperPercent: higher / sorted.length * 100,
    deviation: standardDeviation === 0 ? null : 50 + 10 * (score - average) / standardDeviation,
  };
}
