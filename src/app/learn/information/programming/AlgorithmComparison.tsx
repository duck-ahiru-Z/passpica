'use client';

import { useId, useState } from 'react';
import { compareInformationExtrema, compareInformationSearches, compareInformationSorts, type SortComparisonRow } from '@/src/lib/informationSortComparison';

type ExperimentRow = { title: string; result: string; comparisons: number; steps: number };

function ExperimentResults({ rows }: { rows: ExperimentRow[] | null }) {
  if (!rows) return null;
  return <div className="overflow-x-auto"><table className="w-full border-collapse text-left text-sm"><thead className="bg-slate-100"><tr><th scope="col" className="border border-slate-300 p-2">方法</th><th scope="col" className="border border-slate-300 p-2">結果</th><th scope="col" className="border border-slate-300 p-2">要素比較</th><th scope="col" className="border border-slate-300 p-2">行イベント</th></tr></thead><tbody>{rows.map((row) => <tr key={row.title}><th scope="row" className="border border-slate-300 p-2">{row.title}</th><td className="border border-slate-300 p-2 font-mono">{row.result}</td><td className="border border-slate-300 p-2">{row.comparisons}</td><td className="border border-slate-300 p-2">{row.steps}</td></tr>)}</tbody></table></div>;
}

function ExperimentError({ error }: { error: string }) {
  return error ? <p role="alert" className="border border-red-700 bg-red-50 p-3 text-sm text-red-900">{error}</p> : null;
}

export function ExtremaComparison() {
  const id = useId();
  const inputId = `extrema-input-${id}`;
  const [valuesText, setValuesText] = useState('-8, -3, -10');
  const [results, setResults] = useState<ExperimentRow[] | null>(null);
  const [error, setError] = useState('');
  function compare() {
    setResults(null); setError('');
    const tokens = valuesText.split(',').map((value) => value.trim());
    if (tokens.some((value) => !/^-?\d+$/.test(value))) { setError('整数を1〜8個、カンマ区切りで入力してください。'); return; }
    try { setResults(compareInformationExtrema(tokens.map(Number))); } catch (cause) { setError(cause instanceof Error ? cause.message : '実行できませんでした。'); }
  }
  return <section aria-labelledby={`extrema-heading-${id}`} className="space-y-4 border-t border-slate-300 pt-6"><div><h2 id={`extrema-heading-${id}`} className="text-xl font-bold text-slate-900">最大値・最小値を同じ配列で比べる</h2><p className="mt-2 text-sm leading-6 text-slate-700">I03・I04の教材コードを実行します。比較回数は要素の大小を調べる条件行の実行回数です。配列が1個でも空でもない場合を扱います。</p></div><label htmlFor={inputId} className="block text-sm font-semibold">配列（整数1〜8個）</label><input id={inputId} value={valuesText} onChange={(event) => setValuesText(event.target.value)} className="block w-full max-w-xl border border-slate-400 bg-white px-3 py-2 font-mono text-sm" /><div className="flex flex-wrap gap-2"><button type="button" onClick={() => setValuesText('-8, -3, -10')} className="retro-btn-classic">全て負</button><button type="button" onClick={() => setValuesText('4, 4, 4')} className="retro-btn-classic">全て同じ</button><button type="button" onClick={() => setValuesText('7')} className="retro-btn-classic">1要素</button><button type="button" onClick={compare} className="retro-btn-classic">最大・最小を実行</button></div><ExperimentError error={error} /><ExperimentResults rows={results} /></section>;
}

export function SearchComparison() {
  const id = useId();
  const valuesId = `search-values-${id}`;
  const targetId = `search-target-${id}`;
  const [valuesText, setValuesText] = useState('2, 5, 8, 12, 16, 23, 38');
  const [targetText, setTargetText] = useState('16');
  const [results, setResults] = useState<ExperimentRow[] | null>(null);
  const [error, setError] = useState('');
  function compare() {
    setResults(null); setError('');
    const tokens = valuesText.split(',').map((value) => value.trim());
    if (tokens.some((value) => !/^-?\d+$/.test(value)) || !/^-?\d+$/.test(targetText.trim())) { setError('配列と検索値に整数を入力してください。'); return; }
    try { setResults(compareInformationSearches(tokens.map(Number), Number(targetText))); } catch (cause) { setError(cause instanceof Error ? cause.message : '実行できませんでした。'); }
  }
  return <section aria-labelledby={`search-heading-${id}`} className="space-y-4 border-t border-slate-300 pt-6"><div><h2 id={`search-heading-${id}`} className="text-xl font-bold text-slate-900">線形探索・二分探索を比べる</h2><p className="mt-2 text-sm leading-6 text-slate-700">I17・I18の教材コードを実行します。二分探索のため、配列は昇順で入力してください。並べ替えは自動で行いません。線形探索は最後の一致位置、二分探索は見つかった位置を返します。</p></div><label htmlFor={valuesId} className="block text-sm font-semibold">配列（整数1〜8個）</label><input id={valuesId} value={valuesText} onChange={(event) => setValuesText(event.target.value)} className="block w-full max-w-xl border border-slate-400 bg-white px-3 py-2 font-mono text-sm" /><label htmlFor={targetId} className="block text-sm font-semibold">検索する値</label><input id={targetId} value={targetText} onChange={(event) => setTargetText(event.target.value)} className="block w-full max-w-xl border border-slate-400 bg-white px-3 py-2 font-mono text-sm" inputMode="numeric" /><div className="flex flex-wrap gap-2"><button type="button" onClick={() => setTargetText('2')} className="retro-btn-classic">先頭を探す</button><button type="button" onClick={() => setTargetText('38')} className="retro-btn-classic">末尾を探す</button><button type="button" onClick={() => setTargetText('99')} className="retro-btn-classic">未発見を試す</button><button type="button" onClick={compare} className="retro-btn-classic">2つの方法を実行</button></div><ExperimentError error={error} /><ExperimentResults rows={results} /></section>;
}

export function AlgorithmComparison() {
  const id = useId();
  const headingId = `sort-comparison-heading-${id}`;
  const inputId = `sort-comparison-input-${id}`;
  const [valuesText, setValuesText] = useState('5, 1, 4, 2');
  const [results, setResults] = useState<SortComparisonRow[] | null>(null);
  const [error, setError] = useState('');

  function compare() {
    setError('');
    setResults(null);
    try {
      const tokens = valuesText.split(',').map((value) => value.trim());
      if (tokens.some((value) => !/^-?\d+$/.test(value))) throw new Error('整数を2〜8個、カンマ区切りで入力してください。');
      setResults(compareInformationSorts(tokens.map(Number)));
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : '比較を実行できませんでした。');
    }
  }

  return (
    <section aria-labelledby={headingId} className="space-y-4 border-t border-slate-300 pt-6">
      <div>
        <h2 id={headingId} className="text-xl font-bold text-slate-900">同じ配列で整列方法を比べる</h2>
        <p className="mt-2 text-sm leading-6 text-slate-700">I19〜I21の教材コードをそのまま実行し、同じ入力に対する結果を並べます。教材のカウンタ定義は各講で確認してください。実行ステップは実行器が記録した行イベント数です。</p>
      </div>
      <label className="block text-sm font-semibold" htmlFor={inputId}>配列（整数2〜8個、カンマ区切り）</label>
      <input id={inputId} value={valuesText} onChange={(event) => setValuesText(event.target.value)} className="block w-full max-w-xl border border-slate-400 bg-white px-3 py-2 font-mono text-sm" inputMode="text" />
      <div className="flex flex-wrap gap-2">
        <button type="button" onClick={() => setValuesText('1, 2, 3, 4')} className="retro-btn-classic">整列済み</button>
        <button type="button" onClick={() => setValuesText('4, 3, 2, 1')} className="retro-btn-classic">逆順</button>
        <button type="button" onClick={() => setValuesText('3, -2, 3, 0')} className="retro-btn-classic">重複・負数</button>
        <button type="button" onClick={compare} className="retro-btn-classic">3つの方法を実行</button>
      </div>
      <p className="text-sm text-slate-700">カウンタ欄は教材コードの出力順です。バブル/選択ソートは比較・交換、挿入ソートは要素の右シフトを出力します。</p>
      {error && <p role="alert" className="border border-red-700 bg-red-50 p-3 text-sm text-red-900">{error}</p>}
      {results && <div className="overflow-x-auto"><table className="w-full border-collapse text-left text-sm"><caption className="sr-only">同じ入力で実行した整列アルゴリズムの結果</caption><thead className="bg-slate-100"><tr><th scope="col" className="border border-slate-300 p-2">方法</th><th scope="col" className="border border-slate-300 p-2">整列結果</th><th scope="col" className="border border-slate-300 p-2">教材の回数出力</th><th scope="col" className="border border-slate-300 p-2">行イベント</th></tr></thead><tbody>{results.map((row) => <tr key={row.title}><th scope="row" className="border border-slate-300 p-2">{row.title}</th><td className="border border-slate-300 p-2 font-mono">{row.sorted}</td><td className="border border-slate-300 p-2 font-mono">{row.counters}</td><td className="border border-slate-300 p-2">{row.steps}</td></tr>)}</tbody></table></div>}
    </section>
  );
}
