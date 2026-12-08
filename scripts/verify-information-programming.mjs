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

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

assert(courseLessons.length === 83, `Expected 83 catalog lessons, found ${courseLessons.length}.`);
assert(comprehensiveProblems.length === 10, `Expected 10 comprehensive problems, found ${comprehensiveProblems.length}.`);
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
    continue;
  }
  const output = [];
  const generator = createPseudoLangRunner(content.example.code, content.example.input, content.example.indexBase === 1, { current: output });
  let execution = generator.next();
  let steps = 0;
  while (!execution.done) {
    assert(Number.isInteger(execution.value.line) && execution.value.line >= 0 && execution.value.line < content.example.code.split('\n').length, `${lesson.id} emitted an invalid zero-based source line.`);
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
