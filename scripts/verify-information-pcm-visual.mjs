import assert from 'node:assert/strict';
import fs from 'node:fs';
import { formatBytes, getPcmDataSize } from '../src/lib/informationPcm.ts';

const read = (file) => fs.readFileSync(file, 'utf8');
const page = read('src/app/learn/information/pcm-sampling-visual/page.tsx');
const drill = read('src/app/learn/information/calculation-drill/page.tsx');
const portal = read('src/app/learn/page.tsx');

assert.equal(getPcmDataSize({ sampleRate: 44100, bitDepth: 16, channels: 2, seconds: 1 }), 176400);
assert.equal(getPcmDataSize({ sampleRate: 48000, bitDepth: 24, channels: 2, seconds: 5 }), 1440000);
assert.equal(getPcmDataSize({ sampleRate: 32000, bitDepth: 16, channels: 1, seconds: 10 }), 640000);
assert.equal(formatBytes(176400), '176.4 kB');
assert.equal(formatBytes(1440000), '1.44 MB');
for (const rate of [22050, 32000, 44100, 48000, 96000]) {
  const base = getPcmDataSize({ sampleRate: rate, bitDepth: 8, channels: 1, seconds: 1 });
  assert.equal(getPcmDataSize({ sampleRate: rate, bitDepth: 16, channels: 2, seconds: 5 }), base * 20);
}
assert.match(page, /role="img" aria-label=/);
assert.match(page, /i \/ rate/);
assert.match(page, /2 \*\* demoBits/);
assert.match(page, /段階を見やすくするための説明用設定/);
assert.match(page, /ヘッダーや圧縮は含みません/);
assert.match(page, /href="\/learn\/information\/calculation-drill"/);
assert.match(drill, /href="\/learn\/information\/pcm-sampling-visual"/);
assert.match(portal, /link: '\/learn\/information\/pcm-sampling-visual'/);
console.log('PCM calculations and visual links verified.');
