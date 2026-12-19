'use client';

import Link from 'next/link';
import { useState } from 'react';
import type { ByteMode } from '@/src/lib/informationNumberRepresentation';

export default function NumberRepresentationVisualPage() {
  const [width, setWidth] = useState(8);
  const [raw, setRaw] = useState(13);
  const [mode, setMode] = useState<ByteMode>('unsigned');
  const modulus = 2 ** width;
  const half = modulus / 2;
  const bits = raw.toString(2).padStart(width, '0');
  const signed = raw >= half ? raw - modulus : raw;
  const result = mode === 'unsigned' ? raw : signed;
  const weights = Array.from({ length: width }, (_, i) => mode === 'twos-complement' && i === 0 ? -half : 2 ** (width - i - 1));
  const active = weights.filter((_, i) => bits[i] === '1');
  const presets = [
    { label: 'すべて0', value: 0 },
    { label: '最大の正数', value: half - 1 },
    { label: '最小の負数', value: half },
    { label: '−1', value: modulus - 1 },
  ];

  return <main className="mx-auto max-w-5xl space-y-5 px-4 py-8 text-sm text-slate-800">
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div><p className="text-xs text-slate-500">情報I / 情報のデジタル表現</p><h1 className="text-xl font-bold md:text-2xl">2進数と2の補数</h1></div>
      <div className="flex flex-wrap gap-2"><Link className="retro-btn-classic" href="/learn/information/number-representation-drill">数値表現の演習へ →</Link><Link className="retro-btn-classic" href="/learn">学習一覧へ</Link></div>
    </div>
    <section className="retro-box space-y-4">
      <p className="leading-relaxed text-slate-600">ビットを直接切り替え、同じビット列を符号なし整数と2の補数で読み比べます。左端の重みが変わることに注目してください。</p>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block space-y-2"><span className="font-bold">ビット幅　{width} bit</span>
          <input aria-label="ビット幅" type="range" min="4" max="16" step="1" value={width} className="block w-full accent-blue-600" onChange={e => { const n = Number(e.target.value); setWidth(n); setRaw(v => Math.min(v, 2 ** n - 1)); }} />
          <span className="text-xs text-slate-500">4〜16 bit</span>
        </label>
        <fieldset><legend className="mb-2 font-bold">重みの表示</legend>
          <div className="flex flex-wrap gap-2">{(['unsigned', 'twos-complement'] as const).map(m => <button key={m} type="button" aria-pressed={mode === m} onClick={() => setMode(m)} className={`border px-3 py-2 font-semibold ${mode === m ? 'border-blue-700 bg-blue-100 text-blue-900' : 'border-slate-300 bg-white'}`}>{m === 'unsigned' ? '符号なし' : '2の補数'}</button>)}</div>
        </fieldset>
      </div>
      <div className="border border-slate-300 bg-slate-50 p-3">
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2"><h2 className="font-bold">ビット列を操作</h2><button className="retro-btn-classic" onClick={() => setRaw(0)} type="button">全ビットを0にする</button></div>
        <p className="mb-3 text-xs text-slate-600">各ビットを押すと 0 と 1 が切り替わります。左端は最上位ビットです。</p>
        <div className="grid grid-cols-4 gap-2 sm:grid-cols-8">
          {[...bits].map((bit, i) => <button key={i} type="button" aria-label={`${width - i - 1}桁目のビット`} aria-pressed={bit === '1'} onClick={() => setRaw(v => v ^ (2 ** (width - i - 1)))} className={`min-w-0 border p-2 text-center ${bit === '1' ? 'border-blue-700 bg-blue-100 text-blue-950' : 'border-slate-300 bg-white text-slate-600'} ${i === 0 && mode === 'twos-complement' ? 'border-2 border-amber-600' : ''}`}>
            <span className="block text-xs">{i === 0 && mode === 'twos-complement' && '−'}2<sup>{width - i - 1}</sup></span><span className="block font-mono text-2xl font-bold">{bit}</span><span className="block text-xs">重み {weights[i].toLocaleString('ja-JP')}</span>
          </button>)}
        </div>
      </div>
      <div className="flex flex-wrap gap-2"><span className="self-center text-xs text-slate-500">例を表示</span>{presets.map(p => <button className="retro-btn-classic" key={p.label} type="button" onClick={() => { setRaw(p.value); setMode('twos-complement'); }}>{p.label}</button>)}</div>
    </section>
    <section className="retro-box space-y-3" aria-labelledby="compare-title">
      <h2 id="compare-title" className="font-bold">同じビット列を読み比べる</h2>
      <p className="break-all border bg-slate-50 p-3 font-mono text-lg tracking-wider">{bits}</p>
      <div className="grid gap-3 sm:grid-cols-2" aria-live="polite">
        <div className="border border-blue-300 bg-blue-50 p-4"><p className="font-bold text-blue-900">符号なし整数</p><p className="text-2xl font-bold">{raw.toLocaleString('ja-JP')}</p><p className="text-xs text-slate-600">範囲 0 ～ {(modulus - 1).toLocaleString('ja-JP')}</p></div>
        <div className="border border-amber-300 bg-amber-50 p-4"><p className="font-bold text-amber-900">2の補数</p><p className="text-2xl font-bold">{signed.toLocaleString('ja-JP')}</p><p className="text-xs text-slate-600">範囲 {(-half).toLocaleString('ja-JP')} ～ {(half - 1).toLocaleString('ja-JP')}</p></div>
      </div>
      <div className="border-l-4 border-blue-500 bg-slate-50 p-3"><p className="font-bold">{mode === 'unsigned' ? '符号なし' : '2の補数'}の計算</p><p className="break-words font-mono text-base">{active.length ? active.map((n, i) => i === 0 ? String(n) : n < 0 ? `− ${-n}` : `+ ${n}`).join(' ') : '0'} = {result}</p></div>
      <p className="text-xs leading-relaxed text-slate-600">2の補数では最上位ビットの重みが −2<sup>{width - 1}</sup> になります。最上位ビットが1なら、符号なしの値から {modulus.toLocaleString('ja-JP')} を引いても同じ値になります。</p>
    </section>
    <section className="retro-box space-y-2 bg-slate-50"><h2 className="font-bold">読み取りのポイント</h2><ul className="list-disc space-y-1 pl-5"><li>ビット幅を増やすと表現できる値の種類が増えます。</li><li>「最小の負数」と「−1」で左端のビットと残りの重みを比べましょう。</li></ul></section>
  </main>;
}
