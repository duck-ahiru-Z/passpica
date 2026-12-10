import { neon } from '@neondatabase/serverless';
import { readFile, writeFile } from 'node:fs/promises';

if (!process.env.DATABASE_URL) {
  console.error('Set DATABASE_URL to a private PostgreSQL connection string.');
  process.exit(1);
}
const sql = neon(process.env.DATABASE_URL);
const rounds = JSON.parse(await readFile(new URL('../src/data/mock-exams/keys.json', import.meta.url), 'utf8'));
const rows = await sql`SELECT round_id, version, answers FROM mock_exam_attempts WHERE submitted_at >= now() - interval '12 months'`;
const summary = [];
for (const round of rounds) {
  const attempts = rows.filter((row) => row.round_id === round.id && row.version === round.version);
  const marks = new Map();
  for (const section of round.sections) for (const unit of section.units) unit.slots.forEach((slot, index) => marks.set(slot, { section: section.id, correct: unit.answer[index] }));
  const markStats = [...marks].map(([slot, key]) => {
    const responses = Object.create(null);
    let correct = 0;
    let blank = 0;
    for (const attempt of attempts) {
      const value = attempt.answers?.[slot] ?? '';
      if (value === '') blank += 1;
      else responses[value] = (responses[value] ?? 0) + 1;
      if (value === key.correct) correct += 1;
    }
    return { section: key.section, slot, correctRate: attempts.length ? correct / attempts.length : null, blankRate: attempts.length ? blank / attempts.length : null, responses };
  });
  const units = round.sections.flatMap((section) => section.units.map((unit, index) => {
    const correct = attempts.filter((attempt) => unit.slots.every((slot, slotIndex) => attempt.answers?.[slot] === unit.answer[slotIndex])).length;
    return { section: section.id, unit: `${section.id}-${index + 1}`, slotCount: unit.slots.length, correctRate: attempts.length ? correct / attempts.length : null };
  }));
  summary.push({ roundId: round.id, version: round.version, attemptCount: attempts.length, units, marks: markStats });
}
const output = `${JSON.stringify({ generatedAt: new Date().toISOString(), period: '12 months', rounds: summary }, null, 2)}\n`;
if (process.argv[2]) await writeFile(process.argv[2], output, { flag: 'wx' });
else process.stdout.write(output);
