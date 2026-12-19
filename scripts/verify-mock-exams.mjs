import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { access, readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { getDocument } from 'pdfjs-dist/legacy/build/pdf.mjs';
import { isMockRoundPublished } from '../src/lib/mockExams/availability.ts';
import { normalizeAnswers, scoreAnswers, scoreSummary, toPublicRound } from '../src/lib/mockExams/scoring.ts';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const rounds = JSON.parse(await readFile(path.join(root, 'src/data/mock-exams/keys.json'), 'utf8'));
const assets = JSON.parse(await readFile(path.join(root, 'src/data/mock-exams/source-manifest.json'), 'utf8'));
assert.equal(rounds.length, 10);
assert.equal(assets.length, 9);
assert.deepEqual(rounds.filter((round) => isMockRoundPublished(round.id)).map((round) => round.id), ['round01', 'round02', 'round03']);
const unpublishedRounds = rounds.filter((round) => !isMockRoundPublished(round.id));
assert.equal(unpublishedRounds.length, 7);
assert.ok(assets.every((asset) => /^\/mock-pdfs\/round0[1-3]-(answers|exam|marks)\.pdf$/.test(asset.path)));
for (const round of rounds.filter((item) => isMockRoundPublished(item.id))) {
  for (const kind of ['answers', 'exam', 'marks']) assert.ok(assets.some((asset) => asset.path === `/mock-pdfs/${round.id}-${kind}.pdf`));
}
assert.equal(isMockRoundPublished('round10'), false);
for (const round of unpublishedRounds) {
  for (const kind of ['answers', 'exam', 'marks']) {
    await assert.rejects(access(path.join(root, 'public', 'mock-pdfs', `${round.id}-${kind}.pdf`)), { code: 'ENOENT' });
  }
}
assert.equal(rounds.reduce((n, r) => n + r.marks, 0), 544);
assert.equal(rounds.reduce((n, r) => n + r.sections.reduce((s, x) => s + x.units.length, 0), 0), 519);

for (const asset of assets) {
  const contents = await readFile(path.join(root, 'public', asset.path.replace(/^\//, '')));
  assert.equal(createHash('sha256').update(contents).digest('hex'), asset.sha256, `${asset.path} hash`);
  assert.equal(contents.subarray(0, 5).toString(), '%PDF-', `${asset.path} PDF header`);
}

for (const round of rounds.filter((item) => isMockRoundPublished(item.id))) {
  const answerPdf = new Uint8Array(await readFile(path.join(root, 'public', 'mock-pdfs', `${round.id}-answers.pdf`)));
  const document = await getDocument({ data: answerPdf, useSystemFonts: true, isEvalSupported: false }).promise;
  const firstPage = await document.getPage(1);
  const pageText = (await firstPage.getTextContent()).items.map((item) => item.str).join('').replace(/\s/g, '');
  for (const section of round.sections) {
    const tableRows = section.units.map((unit) => `${unit.slots.map((slot) => slot.split(':').at(-1)).join('・')}${unit.answer}${unit.points}`).join('');
    assert.ok(pageText.includes(tableRows), `${round.id} ${section.id} answer table must match keys`);
  }
  await document.cleanup();
}

for (const round of rounds) {
  assert.equal(round.version, 'final-2026-12-10');
  const slotList = round.sections.flatMap((section) => section.units.flatMap((unit) => unit.slots));
  assert.equal(slotList.length, round.marks, `${round.id} mark count`);
  assert.equal(new Set(slotList).size, slotList.length, `${round.id} slot uniqueness`);
  assert.deepEqual(round.sections.map((section) => section.units.reduce((n, unit) => n + unit.points, 0)), [20, 15, 15, 25, 25]);
  for (const unit of round.sections.flatMap((section) => section.units)) {
    assert.equal(unit.answer.length, unit.slots.length, `${round.id} answer width`);
    assert.match(unit.answer, /^[0-9a-f]+$/);
    assert.ok(Number.isInteger(unit.points) && unit.points > 0);
  }

  const correct = Object.fromEntries(round.sections.flatMap((section) => section.units.flatMap((unit) => unit.slots.map((slot, index) => [slot, unit.answer[index]]))));
  const answers = normalizeAnswers(correct, round);
  assert.ok(answers);
  const fullScore = scoreAnswers(round, answers);
  assert.equal(fullScore.total, 100, `${round.id} perfect score`);
  assert.equal(fullScore.answeredCount, round.marks);
  assert.equal(scoreAnswers(round, {}).total, 0, `${round.id} blank score`);
  assert.equal(toPublicRound(round).sections.flatMap((s) => s.slots).length, round.marks);
  assert.ok(toPublicRound(round).sections.every((section) => !('units' in section) && !('answer' in section)));

  const multi = round.sections.flatMap((section) => section.units).find((unit) => unit.slots.length > 1);
  if (multi) {
    const partial = { ...correct, [multi.slots[0]]: '' };
    const partialScore = scoreAnswers(round, normalizeAnswers(partial, round));
    const target = partialScore.sections.flatMap((s) => s.units).find((unit) => unit.slots.join() === multi.slots.join());
    assert.equal(target.status, 'incomplete');
    assert.equal(target.earnedPoints, 0);
  }
  assert.equal(normalizeAnswers({ ...correct, unknown: '1' }, round), null);
  assert.equal(normalizeAnswers({ ...correct, [slotList[0]]: 'z' }, round), null);
  assert.equal(normalizeAnswers({ ...correct, [slotList[0]]: 'Ｆ' }, round)[slotList[0]], 'f');
}

assert.equal(scoreSummary(Array(9).fill(50)), null);
const tied = scoreSummary([0, 10, 20, 30, 40, 50, 50, 80, 90, 100], 50);
assert.equal(tied.count, 10);
assert.equal(tied.median, 45);
assert.equal(tied.distribution.reduce((n, x) => n + x.count, 0), 10);
assert.equal(tied.rank, 4);
assert.equal(tied.upperPercent, 30);
const constant = scoreSummary(Array(10).fill(100), 100);
assert.equal(constant.deviation, null);
assert.equal(constant.rank, 1);

console.log('Mock exam verification passed: 3 published rounds, 9 PDF hashes, 10 scoring keys, 544 marks, 519 units, scoring and statistics.');
