import { lessonContents } from '../data/information-programming/lesson-content';
import { createPseudoLangRunner } from './pseudoLangRunner';

const algorithms = [
  { id: 'I19', title: 'バブルソート' },
  { id: 'I20', title: '選択ソート' },
  { id: 'I21', title: '挿入ソート' },
] as const;

export type SortComparisonRow = { title: string; sorted: string; counters: string; steps: number };

function replaceInitialArray(code: string, values: number[]) {
  const lines = code.split('\n');
  let initializationCount = 0;
  while (initializationCount < lines.length && /^values\[\d+\] = -?\d+$/.test(lines[initializationCount])) initializationCount += 1;
  if (initializationCount < 2) throw new Error('教材コードの配列初期化を確認できません。');
  return [...values.map((value, index) => `values[${index}] = ${value}`), ...lines.slice(initializationCount)].join('\n');
}

export function compareInformationSorts(values: number[]): SortComparisonRow[] {
  if (values.length < 2 || values.length > 8 || values.some((value) => !Number.isSafeInteger(value))) {
    throw new Error('整数を2〜8個、カンマ区切りで入力してください。');
  }
  return algorithms.map((algorithm) => {
    const example = lessonContents.find((lesson) => lesson.lessonId === algorithm.id)?.example;
    if (!example || example.indexBase !== 0 || example.executionMode === 'read-only') throw new Error(`${algorithm.title}の実行例が利用できません。`);
    const output: string[] = [];
    const runner = createPseudoLangRunner(replaceInitialArray(example.code, values), example.input, false, { current: output });
    let next = runner.next();
    let steps = 0;
    while (!next.done) {
      steps += 1;
      if (steps > 100000) throw new Error(`${algorithm.title}が実行上限を超えました。`);
      next = runner.next();
    }
    if (output.length < 2 || output[0].split(',').length !== values.length) throw new Error(`${algorithm.title}の整列結果を確認できません。`);
    return { title: algorithm.title, sorted: output[0], counters: output.slice(1).join(' / '), steps };
  });
}

function runLessonCode(id: string, code: string) {
  const example = lessonContents.find((lesson) => lesson.lessonId === id)?.example;
  if (!example || example.indexBase !== 0 || example.executionMode === 'read-only') throw new Error(`${id}の実行例が利用できません。`);
  const output: string[] = [];
  const lineEvents: number[] = [];
  const runner = createPseudoLangRunner(code, example.input, false, { current: output });
  let next = runner.next();
  let steps = 0;
  while (!next.done) {
    lineEvents.push((next.value as { line: number }).line);
    if (++steps > 100000) throw new Error(`${id}が実行上限を超えました。`);
    next = runner.next();
  }
  return { output, lineEvents, steps };
}

export function compareInformationExtrema(values: number[]) {
  if (values.length < 1 || values.length > 8 || values.some((value) => !Number.isSafeInteger(value))) throw new Error('整数を1〜8個入力してください。');
  return [
    { id: 'I03', title: '最大値', operator: '>' },
    { id: 'I04', title: '最小値', operator: '<' },
  ].map(({ id, title, operator }) => {
    const example = lessonContents.find((lesson) => lesson.lessonId === id)?.example;
    if (!example) throw new Error(`${title}の教材コードを確認できません。`);
    const code = replaceInitialArray(example.code, values);
    const comparisonLine = code.split('\n').findIndex((line) => line.replaceAll('｜', '').trim().startsWith(`もし values[i] ${operator} `));
    if (comparisonLine < 0) throw new Error(`${title}の比較条件を確認できません。`);
    const run = runLessonCode(id, code);
    return { title, result: run.output[0] ?? '', comparisons: run.lineEvents.filter((line) => line === comparisonLine).length, steps: run.steps };
  });
}

export function compareInformationSearches(values: number[], target: number) {
  if (values.length < 1 || values.length > 8 || values.some((value) => !Number.isSafeInteger(value)) || !Number.isSafeInteger(target)) throw new Error('整数の配列（1〜8個）と検索値を入力してください。');
  if (values.some((value, index) => index > 0 && values[index - 1] > value)) throw new Error('二分探索を比べるため、配列を昇順にしてください。自動では並べ替えません。');
  return [
    { id: 'I17', title: '線形探索', condition: /^もし values\[i\] == -?\d+ ならば:$/ },
    { id: 'I18', title: '二分探索', condition: /^もし values\[mid\] == search_value ならば:$/ },
  ].map(({ id, title, condition }) => {
    const example = lessonContents.find((lesson) => lesson.lessonId === id)?.example;
    if (!example) throw new Error(`${title}の教材コードを確認できません。`);
    let code = replaceInitialArray(example.code, values);
    const lines = code.split('\n');
    const conditionIndex = lines.findIndex((line) => condition.test(line.replaceAll('｜', '').trim()));
    if (conditionIndex < 0) throw new Error(`${title}の要素比較を確認できません。`);
    if (id === 'I17') lines[conditionIndex] = lines[conditionIndex].replace(/== -?\d+/, `== ${target}`);
    else {
      const searchValueIndex = lines.findIndex((line) => line.trim().startsWith('search_value = '));
      if (searchValueIndex < 0) throw new Error('二分探索の検索値を確認できません。');
      lines[searchValueIndex] = `search_value = ${target}`;
    }
    code = lines.join('\n');
    const run = runLessonCode(id, code);
    return { title, result: run.output[0] ?? '未発見', comparisons: run.lineEvents.filter((line) => line === conditionIndex).length, steps: run.steps };
  });
}
