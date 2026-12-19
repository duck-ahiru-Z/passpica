'use client';

import Link from 'next/link';
import { useState } from 'react';
import { formatBytes, getPcmDataSize } from '@/src/lib/informationPcm';

const rates = [22050, 32000, 44100, 48000, 96000];
const depths = [8, 16, 24];

export default function PcmSamplingVisualPage() {
  const [rate, setRate] = useState(44100);
  const [depth, setDepth] = useState(16);
  const [channels, setChannels] = useState(2);
  const [seconds, setSeconds] = useState(10);
  const bytes = getPcmDataSize({ sampleRate: rate, bitDepth: depth, channels, seconds });
  // A magnified 0.5 ms window of a 2 kHz tone, with actual sample spacing.
  const windowSeconds = 0.0005;
  const count = Math.floor(rate * windowSeconds);
  const wave = (t: number) => Math.sin(2 * Math.PI * 2000 * t + 0.4) * 0.8;
  const x = (t: number) => 54 + t / windowSeconds * 550;
  const y = (v: number) => 120 - v * 88;
  const points = Array.from({ length: 321 }, (_, i) => {
    const t = i / 320 * windowSeconds;
    return `${x(t).toFixed(2)},${y(wave(t)).toFixed(2)}`;
  }).join(' ');
  const samples = Array.from({ length: count + 1 }, (_, i) => {
    const t = i / rate;
    const amplitude = wave(t);
    return { x: x(t), y: y(amplitude) };
  });
  const [view, setView] = useState<'sampling' | 'quantization'>('sampling');
  // Enlarge the quantization step for teaching, independently of the PCM setting.
  const [demoBits, setDemoBits] = useState(3);
  const demoLevels = 2 ** demoBits;
  const demoSamples = samples.map(s => ({ ...s, quantizedY: y(Math.round(((120 - s.y) / 88 + 1) * (demoLevels - 1) / 2) * 2 / (demoLevels - 1) - 1) }));

  return <main className="mx-auto max-w-5xl space-y-5 px-4 py-8 text-sm text-slate-800">
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div><p className="text-xs text-slate-500">情報I / 音声のデジタル化</p><h1 className="text-xl font-bold md:text-2xl">標本化とPCMデータ量</h1></div>
      <div className="flex flex-wrap gap-2"><Link className="retro-btn-classic" href="/learn/information/calculation-drill">計算演習へ →</Link><Link className="retro-btn-classic" href="/learn">学習一覧へ</Link></div>
    </div>
    <section className="retro-box space-y-4">
      <p className="leading-relaxed text-slate-600">音の波を一定間隔で取り出し、振幅を整数の段階に丸めて記録します。標本化と量子化を切り替えて、それぞれの意味を確認しましょう。</p>
      <div className="flex flex-wrap gap-2">{(['sampling', 'quantization'] as const).map(v => <button type="button" key={v} aria-pressed={view === v} onClick={() => setView(v)} className={`retro-btn-classic ${view === v ? '!bg-blue-100 !border-blue-600' : ''}`}>{v === 'sampling' ? '1. 標本化' : '2. 量子化'}</button>)}</div>
      <svg viewBox="0 0 640 260" className="block h-auto w-full border border-slate-300 bg-slate-50" role="img" aria-label={`2kHzの音波を標本化。標本間隔 ${(1000000 / rate).toFixed(2)}マイクロ秒。${view === 'quantization' ? `${demoBits}ビットの説明用量子化` : ''}`}>
        {[32, 76, 120, 164, 208].map((v, i) => <g key={v}><line x1="54" x2="604" y1={v} y2={v} stroke="#cbd5e1" strokeDasharray="4 4"/><text x="46" y={v + 4} textAnchor="end" fontSize="12" fill="#475569">{(1 - i * 0.5).toFixed(1)}</text></g>)}
        <text x="12" y="16" fontSize="12" fill="#475569">振幅</text>
        {view === 'quantization' && Array.from({ length: demoLevels }, (_, i) => <line key={i} x1="54" x2="604" y1={y(1 - 2 * i / (demoLevels - 1))} y2={y(1 - 2 * i / (demoLevels - 1))} stroke="#d97706" opacity=".45" />)}
        <polyline points={points} fill="none" stroke="#2563eb" strokeWidth="2.5"/>
        {samples.map((s, i) => <g key={i}><line x1={s.x} x2={s.x} y1="120" y2={view === 'sampling' ? s.y : demoSamples[i].quantizedY} stroke="#94a3b8"/><circle cx={s.x} cy={view === 'sampling' ? s.y : demoSamples[i].quantizedY} r="3.5" fill={view === 'sampling' ? '#ea580c' : '#b45309'}/></g>)}
        <text x="54" y="231" fontSize="12" fill="#475569">0</text><text x="604" y="231" textAnchor="end" fontSize="12" fill="#475569">0.5 ms</text><text x="329" y="250" textAnchor="middle" fontSize="12" fill="#475569">時間</text>
      </svg>
      <p className="text-xs text-slate-600">青線は元の波、点は{view === 'sampling' ? '一定間隔の標本' : '丸めた標本'}です。0.5 ms の区間を拡大表示しています。</p>
      {view === 'quantization' && <label className="block font-bold">量子化の拡大例　{demoBits} bit / {demoLevels} 段階
        <input className="block w-full accent-amber-600" type="range" min="2" max="5" value={demoBits} onChange={e => setDemoBits(Number(e.target.value))}/>
        <span className="text-xs font-normal text-slate-600">段階を見やすくするための説明用設定です。下のデータ量計算には反映しません。</span>
      </label>}
      <label className="block font-bold">標本化周波数
        <select className="mt-2 block w-full border bg-white p-2" value={rate} onChange={e => setRate(Number(e.target.value))}>{rates.map(r => <option key={r} value={r}>{r / 1000} kHz</option>)}</select>
      </label>
      <p className="text-xs text-slate-600">標本間隔 {(1000000 / rate).toFixed(2)} μs。1秒に {rate.toLocaleString('ja-JP')} 回標本化します。</p>
    </section>
    <section className="retro-box space-y-4">
      <h2 className="font-bold">PCMの記録条件</h2>
      <div className="grid gap-4 sm:grid-cols-3">
        <label className="font-semibold">量子化ビット数<select className="mt-2 block w-full border bg-white p-2" value={depth} onChange={e => setDepth(Number(e.target.value))}>{depths.map(d => <option key={d} value={d}>{d} bit</option>)}</select><span className="text-xs font-normal text-slate-600">{(2 ** depth).toLocaleString('ja-JP')} 段階</span></label>
        <label className="font-semibold">チャンネル<select className="mt-2 block w-full border bg-white p-2" value={channels} onChange={e => setChannels(Number(e.target.value))}><option value={1}>モノラル（1）</option><option value={2}>ステレオ（2）</option></select></label>
        <label className="font-semibold">記録時間<select className="mt-2 block w-full border bg-white p-2" value={seconds} onChange={e => setSeconds(Number(e.target.value))}>{[1, 5, 10, 30, 60].map(s => <option key={s} value={s}>{s} 秒</option>)}</select></label>
      </div>
      <div className="border border-amber-300 bg-amber-50 p-4" aria-live="polite">
        <p className="font-bold">非圧縮PCMのデータ量</p>
        <p className="mt-1 text-2xl font-bold text-amber-950">{formatBytes(bytes)}</p>
        <p className="mt-2 break-words font-mono">{rate.toLocaleString('ja-JP')} × {depth} × {channels} × {seconds} ÷ 8 = {bytes.toLocaleString('ja-JP')} byte</p>
        <p className="mt-2 text-xs text-slate-600">周波数 × ビット数 × チャンネル数 × 秒数 ÷ 8。ヘッダーや圧縮は含みません。</p>
      </div>
    </section>
    <section className="retro-box space-y-2 bg-slate-50"><h2 className="font-bold">読み取りのポイント</h2><ul className="list-disc space-y-1 pl-5"><li>周波数を2倍にすると標本数もデータ量も2倍になります。</li><li>量子化ビットを1増やすと段階数は2倍になります。データ量はビット数に比例します。</li><li>ステレオでは同じ時間に2チャンネル分を記録します。</li></ul></section>
  </main>;
}
