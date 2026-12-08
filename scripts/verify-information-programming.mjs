import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import ts from 'typescript';

const require = createRequire(import.meta.url);
require.extensions['.ts'] = (module, filename) => {
  const source = readFileSync(filename, 'utf8');
  module._compile(ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } }).outputText, filename);
};

const { courseLessons } = require('../src/data/information-programming/course.ts');
const { lessonContents } = require('../src/data/information-programming/lesson-content.ts');
const { lessonQuestions } = require('../src/data/information-programming/questions.ts');
const { chapterQuestions, chapterEndLessonIds } = require('../src/data/information-programming/chapter-questions.ts');
const { createPseudoLangRunner } = require('../src/lib/pseudoLangRunner.ts');
const { comprehensiveProblems } = require('../src/data/information-programming/comprehensive.ts');
const { compareInformationExtrema, compareInformationSearches, compareInformationSorts } = require('../src/lib/informationSortComparison.ts');
const { getInformationProgrammingOptionOrder } = require('../src/lib/informationProgrammingOptions.ts');
const { deriveInformationTimeline } = require('../src/lib/informationProgrammingTimeline.ts');

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

function verifyAnswerPositions(questions, label) {
  const positionCounts = {};
  for (const question of questions) {
    const order = getInformationProgrammingOptionOrder(question.id, question.options.length);
    assert(order.length === question.options.length && new Set(order).size === question.options.length, `${question.id} has an invalid option permutation.`);
    assert(order.every((index) => Number.isInteger(index) && index >= 0 && index < question.options.length), `${question.id} has an out-of-range option index.`);
    assert(JSON.stringify(order) === JSON.stringify(getInformationProgrammingOptionOrder(question.id, question.options.length)), `${question.id} option order is unstable.`);
    const displayAnswerIndex = order.indexOf(question.answerIndex);
    assert(displayAnswerIndex >= 0 && question.options[order[displayAnswerIndex]] === question.options[question.answerIndex], `${question.id} shuffled away its answer.`);
    positionCounts[displayAnswerIndex] = (positionCounts[displayAnswerIndex] ?? 0) + 1;
  }
  const highestAvailablePosition = Math.max(...questions.map((question) => question.options.length - 1));
  for (let index = 0; index <= highestAvailablePosition; index += 1) {
    assert(positionCounts[index] > 0, `${label} never places a correct answer at option ${index + 1}.`);
  }
  assert(Math.max(...Object.values(positionCounts)) / questions.length < 0.6, `${label} correct answers are too concentrated in one position.`);
  return positionCounts;
}

assert(courseLessons.length === 83, `Expected 83 catalog lessons, found ${courseLessons.length}.`);
assert(comprehensiveProblems.length === 10, `Expected 10 comprehensive problems, found ${comprehensiveProblems.length}.`);
const lessonAnswerPositions = verifyAnswerPositions(lessonQuestions, 'Lesson questions');
const chapterAnswerPositions = verifyAnswerPositions(Object.values(chapterQuestions).flat(), 'Chapter questions');
const comprehensiveAnswerPositions = verifyAnswerPositions(comprehensiveProblems.flatMap((problem) => problem.questions), 'Comprehensive questions');
const allQuestions = [...lessonQuestions, ...Object.values(chapterQuestions).flat(), ...comprehensiveProblems.flatMap((problem) => problem.questions)];
assert(new Set(allQuestions.map((question) => question.id)).size === allQuestions.length, 'Question IDs must be unique across the complete course.');
for (const question of allQuestions) {
  assert(question.prompt.trim().length > 0, `${question.id} has no question text.`);
  assert(question.options.length >= 2 && Number.isInteger(question.answerIndex) && question.answerIndex >= 0 && question.answerIndex < question.options.length, `${question.id} has an invalid answer.`);
  assert(question.options.every((option) => option.trim().length > 0), `${question.id} has an empty answer choice.`);
  assert(new Set(question.options.map((option) => option.trim())).size === question.options.length, `${question.id} has duplicate answer choices.`);
  assert(question.explanation.trim().length > 0, `${question.id} has no rationale.`);
}
const problemIds = new Set();
for (const problem of comprehensiveProblems) {
  assert(!problemIds.has(problem.id), `Duplicate comprehensive problem ${problem.id}.`);
  problemIds.add(problem.id);
  assert(problem.questions.length >= 4 && problem.questions.length <= 6, `${problem.id} must have 4–6 questions.`);
  const output = [];
  const runner = createPseudoLangRunner(problem.example.code, problem.example.input, problem.example.indexBase === 1, { current: output });
  let frame = runner.next();
  let steps = 0;
  while (!frame.done) {
    if (++steps > 10000) throw new Error(`${problem.id} exceeded the step cap.`);
    frame = runner.next();
  }
  assert(JSON.stringify(output) === JSON.stringify(problem.example.expectedOutput), `${problem.id} example output mismatch: ${JSON.stringify(output)}.`);
  const questionIds = new Set();
  for (const question of problem.questions) {
    assert(!questionIds.has(question.id), `Duplicate question ${question.id} in ${problem.id}.`);
    questionIds.add(question.id);
    assert(question.options.length >= 2 && question.answerIndex >= 0 && question.answerIndex < question.options.length, `${question.id} has an invalid answer.`);
    assert(question.explanation.trim().length > 0, `${question.id} has no rationale.`);
  }
}
assert(['B', 'I', 'A'].every((level) => courseLessons.filter((lesson) => lesson.level === level).length === ({ B: 28, I: 28, A: 27 })[level]), 'Lesson counts must match the curriculum by level.');
assert(new Set(courseLessons.map((lesson) => lesson.id)).size === courseLessons.length, 'Lesson IDs must be unique.');
assert(new Set(courseLessons.map((lesson) => lesson.slug)).size === courseLessons.length, 'Lesson slugs must be unique.');
const lessonById = new Map(courseLessons.map((lesson) => [lesson.id, lesson]));
for (const lesson of courseLessons) {
  assert(lesson.chapterId.startsWith(`${lesson.level}-`), `${lesson.id} has a chapter from another level.`);
  assert(lesson.objective.trim() && lesson.title.trim() && lesson.visualizer.trim(), `${lesson.id} has missing curriculum metadata.`);
  assert(Number.isInteger(lesson.estimatedMinutes) && lesson.estimatedMinutes > 0, `${lesson.id} has invalid reading time.`);
  assert(typeof lesson.extension === 'boolean', `${lesson.id} has no extension classification.`);
  assert(new Set(lesson.prerequisiteIds).size === lesson.prerequisiteIds.length, `${lesson.id} repeats a prerequisite.`);
  for (const prerequisiteId of lesson.prerequisiteIds) {
    assert(prerequisiteId !== lesson.id && lessonById.has(prerequisiteId), `${lesson.id} has an invalid prerequisite ${prerequisiteId}.`);
  }
}
const visiting = new Set();
const visited = new Set();
function visitPrerequisites(id) {
  if (visiting.has(id)) throw new Error(`Prerequisite cycle includes ${id}.`);
  if (visited.has(id)) return;
  visiting.add(id);
  for (const prerequisiteId of lessonById.get(id).prerequisiteIds) visitPrerequisites(prerequisiteId);
  visiting.delete(id);
  visited.add(id);
}
for (const lesson of courseLessons) visitPrerequisites(lesson.id);
assert(new Set(lessonQuestions.map((question) => question.id)).size === lessonQuestions.length, 'Question IDs must be unique.');
for (const [chapterId, questions] of Object.entries(chapterQuestions)) {
  assert(questions.length >= 4 && questions.length <= 6, chapterId + ' needs four to six chapter-check questions.');
  assert(lessonById.has(chapterEndLessonIds[chapterId]), chapterId + ' has no chapter end.');
  assert(lessonById.get(chapterEndLessonIds[chapterId]).chapterId === chapterId, chapterId + ' points to a lesson from another chapter.');
  for (const question of questions) {
    assert(question.options.length >= 2 && question.answerIndex >= 0 && question.answerIndex < question.options.length, question.id + ' has an invalid answer.');
    assert(question.explanation.trim().length > 0, question.id + ' has no explanation.');
  }
}
assert(new Set(lessonContents.map((content) => content.exampleId)).size === lessonContents.length, 'Example IDs must be unique.');

for (const values of [[1, 2], [4, 3, 2, 1], [3, -2, 3, 0], [-8, -3, -10], [8, 3, 6, -2, 5, 5, 0, -1]]) {
  const expected = [...values].sort((left, right) => left - right).join(',');
  const rows = compareInformationSorts(values);
  assert(rows.length === 3, 'Sort comparison must execute all three published algorithms.');
  const bubble = [...values]; let bubbleComparisons = 0; let bubbleSwaps = 0;
  for (let i = 0; i < bubble.length - 1; i += 1) for (let j = 0; j < bubble.length - i - 1; j += 1) {
    bubbleComparisons += 1;
    if (bubble[j] > bubble[j + 1]) { [bubble[j], bubble[j + 1]] = [bubble[j + 1], bubble[j]]; bubbleSwaps += 1; }
  }
  const selection = [...values]; let selectionComparisons = 0; let selectionSwaps = 0;
  for (let i = 0; i < selection.length - 1; i += 1) {
    let minIndex = i;
    for (let j = i + 1; j < selection.length; j += 1) { selectionComparisons += 1; if (selection[j] < selection[minIndex]) minIndex = j; }
    [selection[i], selection[minIndex]] = [selection[minIndex], selection[i]]; selectionSwaps += 1;
  }
  const insertion = [...values]; let insertionShifts = 0;
  for (let i = 1; i < insertion.length; i += 1) {
    const key = insertion[i]; let j = i - 1;
    while (j >= 0 && insertion[j] > key) { insertion[j + 1] = insertion[j]; insertionShifts += 1; j -= 1; }
    insertion[j + 1] = key;
  }
  const expectedCounters = [`${bubbleComparisons} / ${bubbleSwaps}`, `${selectionComparisons} / ${selectionSwaps}`, String(insertionShifts)];
  for (const [index, row] of rows.entries()) {
    assert(row.sorted === expected, `${row.title} did not sort the shared input ${values.join(',')}: ${row.sorted}.`);
    assert(row.counters === expectedCounters[index], `${row.title} counter mismatch for ${values.join(',')}: ${row.counters}, expected ${expectedCounters[index]}.`);
    assert(row.counters && row.steps > 0, `${row.title} did not return execution evidence.`);
  }
}
for (const invalid of [[], [1], Array.from({ length: 9 }, (_, index) => index), [1.5, 2], [Number.MAX_SAFE_INTEGER + 1, 2]]) {
  let rejected = false;
  try { compareInformationSorts(invalid); } catch { rejected = true; }
  assert(rejected, `Sort comparison accepted invalid input ${invalid.join(',')}.`);
}
for (const values of [[-8, -3, -10], [4, 4, 4], [7], [5, -2, 8, 1]]) {
  const rows = compareInformationExtrema(values);
  assert(rows[0].result === String(Math.max(...values)) && rows[1].result === String(Math.min(...values)), `Extrema comparison returned a wrong result for ${values.join(',')}.`);
  assert(rows.every((row) => row.comparisons === values.length - 1 && row.steps > 0), `Extrema comparison count mismatch for ${values.join(',')}.`);
}
for (const [values, target] of [[[2, 5, 8, 12, 16, 23, 38], 16], [[2, 5, 8, 12], 2], [[2, 5, 8, 12], 12], [[2, 5, 8, 12], 99], [[1, 4, 4, 9], 4]]) {
  const rows = compareInformationSearches(values, target);
  const linearExpected = values.lastIndexOf(target);
  assert((rows[0].result === '未発見') === (linearExpected < 0), `Linear search found status mismatch in ${values.join(',')} for ${target}.`);
  if (linearExpected >= 0) assert(Number(rows[0].result) === linearExpected && Number(rows[1].result) >= 0 && values[Number(rows[1].result)] === target, `Search result mismatch in ${values.join(',')} for ${target}.`);
  else assert(rows[1].result === '未発見', `Binary search should not find ${target} in ${values.join(',')}.`);
  let left = 0; let right = values.length - 1; let expectedBinaryComparisons = 0;
  while (left <= right) { const middle = Math.floor((left + right) / 2); expectedBinaryComparisons += 1; if (values[middle] === target) break; if (values[middle] < target) left = middle + 1; else right = middle - 1; }
  assert(rows[0].comparisons === values.length && rows[1].comparisons === expectedBinaryComparisons, `Search comparison count mismatch in ${values.join(',')} for ${target}.`);
  assert(rows.every((row) => row.steps > 0), 'Search comparison did not return execution evidence.');
}
let unsortedSearchRejected = false;
try { compareInformationSearches([2, 4, 1], 4); } catch { unsortedSearchRejected = true; }
assert(unsortedSearchRejected, 'Binary-search experiment must reject unsorted values without sorting them.');

const reviewable = courseLessons.filter((lesson) => lesson.status === 'reviewed' || lesson.status === 'published');
for (const lesson of reviewable) {
  const content = lessonContents.find((item) => item.lessonId === lesson.id);
  assert(content?.sections.length, `${lesson.id} is marked reviewed without lesson text.`);
  assert(content.exampleId && content.example.code.trim(), `${lesson.id} is missing a named runnable example.`);
  assert(content.example.code.trim().length > 0, `${lesson.id} has an empty example.`);
  assert(content.example.executionMode === undefined || content.example.executionMode === 'runnable' || content.example.executionMode === 'read-only', `${lesson.id} has an unknown execution mode.`);
  const questions = lessonQuestions.filter((question) => question.lessonId === lesson.id);
  assert(questions.length === 3, `${lesson.id} needs three checked questions.`);
  for (const question of questions) {
    assert(question.options.length >= 2 && question.answerIndex >= 0 && question.answerIndex < question.options.length, `${question.id} has an invalid answer.`);
    assert(question.explanation.trim().length > 0, `${question.id} has no explanation.`);
  }
  if (content.example.executionMode === 'read-only') {
    assert(content.example.executionNotice?.trim(), `${lesson.id} needs a clear read-only execution notice.`);
    if (content.example.functionTrace) {
      assert(content.example.functionTrace.length > 0, `${lesson.id} has an empty function trace.`);
      for (const [index, frame] of content.example.functionTrace.entries()) {
        assert(frame.call.trim() && frame.arguments.trim() && frame.localWork.trim() && frame.returnValue.trim(), `${lesson.id} function trace ${index + 1} is incomplete.`);
        assert(Number.isInteger(frame.depth) && frame.depth >= 0 && frame.depth <= 4, `${lesson.id} function trace ${index + 1} has invalid depth.`);
      }
    }
    continue;
  }
  const output = [];
  const generator = createPseudoLangRunner(content.example.code, content.example.input, content.example.indexBase === 1, { current: output });
  const timeAxisFrames = [];
  let execution = generator.next();
  let steps = 0;
  while (!execution.done) {
    assert(Number.isInteger(execution.value.line) && execution.value.line >= 0 && execution.value.line < content.example.code.split('\n').length, `${lesson.id} emitted an invalid zero-based source line.`);
    if (content.example.timeAxis) timeAxisFrames.push({ line: execution.value.line, variables: structuredClone(execution.value.getVars()) });
    if (++steps > 10000) throw new Error(`${lesson.id} exceeded the verification step cap.`);
    execution = generator.next();
  }
  if (content.example.expectedOutputRanges) {
    assert(output.length === content.example.expectedOutputRanges.length, `${lesson.id} produced an unexpected number of output values.`);
    for (const [outputIndex, range] of content.example.expectedOutputRanges.entries()) {
      const value = Number(output[outputIndex]);
      assert(Number.isFinite(value) && value >= range.min && (range.maxInclusive ? value <= range.max : value < range.max), `${lesson.id} output ${outputIndex + 1} is outside its declared range: ${output[outputIndex]}.`);
    }
    for (let trial = 0; trial < 24; trial += 1) {
      const repeatOutput = [];
      const repeatRunner = createPseudoLangRunner(content.example.code, content.example.input, content.example.indexBase === 1, { current: repeatOutput });
      let repeatExecution = repeatRunner.next();
      let repeatSteps = 0;
      while (!repeatExecution.done) {
        if (++repeatSteps > 10000) throw new Error(`${lesson.id} random output trial exceeded the verification step cap.`);
        repeatExecution = repeatRunner.next();
      }
      assert(repeatOutput.length === content.example.expectedOutputRanges.length, `${lesson.id} random trial produced an unexpected output count.`);
      for (const [outputIndex, range] of content.example.expectedOutputRanges.entries()) {
        const value = Number(repeatOutput[outputIndex]);
        assert(Number.isFinite(value) && value >= range.min && (range.maxInclusive ? value <= range.max : value < range.max), `${lesson.id} random trial output ${outputIndex + 1} is out of range.`);
      }
    }
  } else {
    assert(JSON.stringify(output) === JSON.stringify(content.example.expectedOutput), `${lesson.id} expected ${JSON.stringify(content.example.expectedOutput)} but produced ${JSON.stringify(output)}.`);
  }
  if (content.example.timeAxis) {
    const config = content.example.timeAxis;
    assert(config.unit === '分' && config.entityLabel.trim() && config.indexBase === content.example.indexBase, `${lesson.id} has an incomplete or inconsistent time-axis configuration.`);
    const rows = deriveInformationTimeline(timeAxisFrames, content.example.code, config);
    const expected = lesson.id === 'I27'
      ? [[0, 0, 3], [2, 3, 5], [5, 5, 6]]
      : lesson.id === 'A16'
        ? [[0, 0, 3], [1, 3, 5], [2, 5, 6]]
        : null;
    assert(expected && JSON.stringify(rows.map(({ arrival, start, finish }) => [arrival, start, finish])) === JSON.stringify(expected), `${lesson.id} timeline does not match actual execution frames.`);
    const firstTimelineFrame = timeAxisFrames.findIndex((_, index) => deriveInformationTimeline(timeAxisFrames.slice(0, index + 1), content.example.code, config).length === 1);
    assert(firstTimelineFrame >= 0, `${lesson.id} timeline must reveal entities only as their execution completes.`);

    const changedArrivalCode = content.example.code.replace(/arrival\[1\] = \d+/, 'arrival[1] = 4');
    const changedOutput = [];
    const changedRunner = createPseudoLangRunner(changedArrivalCode, content.example.input, content.example.indexBase === 1, { current: changedOutput });
    const changedFrames = [];
    let changedExecution = changedRunner.next();
    while (!changedExecution.done) {
      changedFrames.push({ line: changedExecution.value.line, variables: structuredClone(changedExecution.value.getVars()) });
      changedExecution = changedRunner.next();
    }
    const changedRows = deriveInformationTimeline(changedFrames, changedArrivalCode, config);
    const changedExpected = lesson.id === 'I27' ? [[0, 0, 3], [4, 4, 6], [5, 6, 7]] : [[0, 0, 3], [4, 4, 6], [2, 6, 7]];
    assert(JSON.stringify(changedRows.map(({ arrival, start, finish }) => [arrival, start, finish])) === JSON.stringify(changedExpected), `${lesson.id} timeline did not follow edited input values.`);
    assert(deriveInformationTimeline(changedFrames, changedArrivalCode.replace(/finish = start \+ duration\[i\]/, 'done = start + duration[i]'), config).length === 0, `${lesson.id} timeline must hide itself when its configured finish value is no longer produced.`);
    assert(deriveInformationTimeline(changedFrames, changedArrivalCode.replace('start = 最大値(arrival[i], finish)', 'begin = 最大値(arrival[i], finish)'), config).length === 0, `${lesson.id} timeline must not reuse a stale start value.`);
  } else {
    assert(content.example.timeAxis === undefined, `${lesson.id} unexpectedly enables a time-axis visualizer.`);
  }
  const verifyAdditionalCase = (code, input, expectedOutput, indexBase, label) => {
    const caseOutput = [];
    const caseRunner = createPseudoLangRunner(code, input ?? '', indexBase === 1, { current: caseOutput });
    let caseExecution = caseRunner.next();
    let caseSteps = 0;
    while (!caseExecution.done) {
      assert(Number.isInteger(caseExecution.value.line) && caseExecution.value.line >= 0 && caseExecution.value.line < code.split('\n').length, `${lesson.id} ${label} emitted an invalid source line.`);
      if (++caseSteps > 10000) throw new Error(`${lesson.id} ${label} exceeded the verification step cap.`);
      caseExecution = caseRunner.next();
    }
    assert(JSON.stringify(caseOutput) === JSON.stringify(expectedOutput), `${lesson.id} ${label} expected ${JSON.stringify(expectedOutput)} but produced ${JSON.stringify(caseOutput)}.`);
  };
  if (content.example.testCases?.length) {
    for (const [testIndex, testCase] of content.example.testCases.entries()) {
      verifyAdditionalCase(testCase.code, testCase.input, testCase.expectedOutput, testCase.indexBase, `test ${testIndex + 1}`);
    }
  }
  if (['I19', 'I20', 'I21', 'I22', 'I23'].includes(lesson.id)) {
    for (const [probeIndex, values] of [[1, 2, 3, 4], [4, 3, 2, 1], [2, 2, 1, 1]].entries()) {
      let code = content.example.code.replace(/values\[(\d+)\] = -?\d+/g, (_, index) => `values[${index}] = ${values[Number(index)]}`);
      const sorted = [...values];
      let comparisons = 0;
      let swaps = 0;
      let shifts = 0;
      let expected;
      if (lesson.id === 'I19' || lesson.id === 'I22' || lesson.id === 'I23') {
        const ascending = lesson.id !== 'I22' || probeIndex === 1;
        if (lesson.id === 'I22') code = code.replace('ascending = false', `ascending = ${ascending}`);
        for (let pass = 0; pass < sorted.length - 1; pass += 1) {
          for (let index = 0; index < sorted.length - pass - 1; index += 1) {
            comparisons += 1;
            if (ascending ? sorted[index] > sorted[index + 1] : sorted[index] < sorted[index + 1]) {
              [sorted[index], sorted[index + 1]] = [sorted[index + 1], sorted[index]];
              swaps += 1;
            }
          }
        }
        expected = lesson.id === 'I19' || lesson.id === 'I23' ? [sorted.join(','), String(comparisons), String(swaps)] : [sorted.join(',')];
      } else if (lesson.id === 'I20') {
        for (let pass = 0; pass < sorted.length - 1; pass += 1) {
          let minimum = pass;
          for (let index = pass + 1; index < sorted.length; index += 1) {
            comparisons += 1;
            if (sorted[index] < sorted[minimum]) minimum = index;
          }
          [sorted[pass], sorted[minimum]] = [sorted[minimum], sorted[pass]];
          swaps += 1;
        }
        expected = [sorted.join(','), String(comparisons), String(swaps)];
      } else {
        for (let pass = 1; pass < sorted.length; pass += 1) {
          const key = sorted[pass];
          let index = pass - 1;
          while (index >= 0 && sorted[index] > key) {
            sorted[index + 1] = sorted[index];
            shifts += 1;
            index -= 1;
          }
          sorted[index + 1] = key;
        }
        expected = [sorted.join(','), String(shifts)];
      }
      verifyAdditionalCase(code, content.example.input, expected, content.example.indexBase, `sort probe ${probeIndex + 1}`);
    }
  }
  if (lesson.id === 'I24') {
    for (const [probeIndex, searchValue] of [2, 39].entries()) {
      const code = content.example.code.replace('search_value = 16', `search_value = ${searchValue}`);
      const found = searchValue === 2 ? '0' : '-1';
      const linearCount = searchValue === 2 ? '1' : '7';
      const binaryCount = '3';
      verifyAdditionalCase(code, content.example.input, [found, linearCount, found, binaryCount], content.example.indexBase, `search comparison probe ${probeIndex + 1}`);
    }
  }
  for (const [testIndex, testCase] of (content.example.testCases ?? []).entries()) {
    const testOutput = [];
    const testRunner = createPseudoLangRunner(testCase.code, testCase.input ?? '', testCase.indexBase === 1, { current: testOutput });
    let testExecution = testRunner.next();
    let testSteps = 0;
    while (!testExecution.done) {
      assert(Number.isInteger(testExecution.value.line) && testExecution.value.line >= 0 && testExecution.value.line < testCase.code.split('\n').length, `${lesson.id} test ${testIndex + 1} emitted an invalid source line.`);
      if (++testSteps > 10000) throw new Error(`${lesson.id} test ${testIndex + 1} exceeded the verification step cap.`);
      testExecution = testRunner.next();
    }
    assert(JSON.stringify(testOutput) === JSON.stringify(testCase.expectedOutput), `${lesson.id} test ${testIndex + 1} expected ${JSON.stringify(testCase.expectedOutput)} but produced ${JSON.stringify(testOutput)}.`);
  }
}

const publishedCount = reviewable.filter((lesson) => lesson.status === 'published').length;
console.log(`Verified ${courseLessons.length} curriculum records, ${publishedCount} published lesson(s), executable examples, and their questions.`);
console.log(`Correct answer positions verified: lessons ${JSON.stringify(lessonAnswerPositions)}, chapters ${JSON.stringify(chapterAnswerPositions)}, comprehensive ${JSON.stringify(comprehensiveAnswerPositions)}.`);
