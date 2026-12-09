export type TimelineTraceFrame = {
  line: number;
  variables: Record<string, unknown>;
};

export type InformationTimelineConfig = {
  arrivalArray: string;
  startVariable: string;
  finishVariable: string;
  indexVariable: string;
  indexBase: 0 | 1;
  entityLabel: string;
  unit: string;
};

export type InformationTimelineEvent = {
  index: number;
  arrival: number;
  start: number;
  finish: number;
};

function finiteNumber(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value);
}

/** Derives timeline rows only from frames where the declared finish variable is assigned. */
export function deriveInformationTimeline(
  frames: TimelineTraceFrame[],
  code: string,
  config: InformationTimelineConfig,
): InformationTimelineEvent[] {
  const finishAssignmentLines = new Set<number>();
  const startAssignmentLines = new Set<number>();
  code.split('\n').forEach((line, index) => {
    const assignment = line.replace(/^(?:｜\s*)+/, '').match(/^\s*([A-Za-z][A-Za-z0-9_]*)\s*=(?!=)/);
    if (assignment?.[1] === config.finishVariable) finishAssignmentLines.add(index);
    if (assignment?.[1] === config.startVariable) startAssignmentLines.add(index);
  });
  if (finishAssignmentLines.size === 0 || startAssignmentLines.size === 0) return [];

  const eventsByIndex = new Map<number, InformationTimelineEvent>();
  let currentIndex: number | null = null;
  let startForCurrentIndex: number | null = null;
  for (const frame of frames) {
    const { variables } = frame;
    const index = variables[config.indexVariable];
    if (!finiteNumber(index) || !Number.isInteger(index)) {
      currentIndex = null;
      startForCurrentIndex = null;
      continue;
    }
    if (index !== currentIndex) {
      currentIndex = index;
      startForCurrentIndex = null;
    }
    if (startAssignmentLines.has(frame.line)) {
      const start = variables[config.startVariable];
      if (finiteNumber(start)) startForCurrentIndex = start;
    }
    if (!finishAssignmentLines.has(frame.line)) continue;
    const arrivals = variables[config.arrivalArray];
    const start = variables[config.startVariable];
    const finish = variables[config.finishVariable];
    if (!Array.isArray(arrivals) || !finiteNumber(start) || !finiteNumber(finish) || startForCurrentIndex !== start) continue;

    const arrayIndex = index - config.indexBase;
    const arrival = arrivals[arrayIndex];
    if (!finiteNumber(arrival) || arrival < 0 || start < arrival || finish < start) continue;
    eventsByIndex.set(index, { index, arrival, start, finish });
  }
  return [...eventsByIndex.values()];
}
