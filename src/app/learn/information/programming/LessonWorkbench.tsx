'use client';

import { useCallback, useEffect, useId, useRef, useState } from 'react';
import { createPseudoLangRunner } from '@/src/lib/pseudoLangRunner';
import type { LessonExample } from '@/src/data/information-programming/types';
import { TimelineVisualizer } from './TimelineVisualizer';

type TraceFrame = { line: number; variables: Record<string, unknown>; output: string[]; branch?: boolean };

function copyVariables(variables: Record<string, unknown>) {
  try {
    return structuredClone(variables);
  } catch {
    return { ...variables };
  }
}

function displayValue(value: unknown) {
  if (typeof value === 'string') return JSON.stringify(value);
  try {
    return JSON.stringify(value) ?? String(value);
  } catch {
    return '[表示できない値]';
  }
}

export function LessonWorkbench({ example }: { example: LessonExample }) {
  const id = useId();
  const headingId = `example-heading-${id}`;
  const promptId = `lesson-try-prompt-${id}`;
  const codeId = `lesson-code-${id}`;
  const tracePositionId = `trace-position-${id}`;
  const [code, setCode] = useState(example.code);
  const [indexBase, setIndexBase] = useState<0 | 1>(example.indexBase);
  const [frames, setFrames] = useState<TraceFrame[]>([]);
  const framesRef = useRef<TraceFrame[]>([]);
  const [cursor, setCursor] = useState(-1);
  const cursorRef = useRef(-1);
  const [isPlaying, setIsPlaying] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [speed, setSpeed] = useState(500);
  const [output, setOutput] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [isFinished, setIsFinished] = useState(false);
  const finishedRef = useRef(false);
  const generatorRef = useRef<Generator | null>(null);
  const outputBufferRef = useRef<string[]>([]);
  const currentFrame = frames[cursor];
  const previousOutputCount = cursor > 0 ? frames[cursor - 1].output.length : 0;
  const currentOutputDelta = currentFrame?.output.slice(previousOutputCount) ?? [];

  function moveTo(index: number) {
    const nextIndex = Math.max(-1, Math.min(index, framesRef.current.length - 1));
    cursorRef.current = nextIndex;
    setCursor(nextIndex);
    setOutput(nextIndex >= 0 ? [...framesRef.current[nextIndex].output] : []);
    if (nextIndex < framesRef.current.length - 1) setIsFinished(false);
    else if (finishedRef.current) setIsFinished(true);
  }

  function reset() {
    generatorRef.current = null;
    outputBufferRef.current = [];
    framesRef.current = [];
    cursorRef.current = -1;
    finishedRef.current = false;
    setFrames([]);
    setCursor(-1);
    setOutput([]);
    setError(null);
    setIsFinished(false);
  }

  const advance = useCallback(() => {
    if (error) return false;
    if (cursorRef.current < framesRef.current.length - 1) {
      moveTo(cursorRef.current + 1);
      return true;
    }
    if (finishedRef.current) return false;
    try {
      if (!generatorRef.current) {
        outputBufferRef.current = [];
        generatorRef.current = createPseudoLangRunner(code, example.input, indexBase === 1, outputBufferRef);
      }
      const result = generatorRef.current.next();
      setOutput([...outputBufferRef.current]);
      if (result.done) {
        generatorRef.current = null;
        finishedRef.current = true;
        setIsFinished(true);
        return false;
      }
      const event = result.value as { line: number; getVars: () => Record<string, unknown>; branch?: boolean };
      const frame = {
        line: event.line,
        variables: copyVariables(event.getVars()),
        output: [...outputBufferRef.current],
        ...(event.branch === undefined ? {} : { branch: event.branch }),
      };
      framesRef.current = [...framesRef.current.slice(-199), frame];
      setFrames(framesRef.current);
      moveTo(framesRef.current.length - 1);
      return true;
    } catch (cause) {
      generatorRef.current = null;
      setError(cause instanceof Error ? cause.message : 'プログラムを実行できませんでした。');
      return false;
    }
  }, [code, error, example.input, indexBase]);

  function runToEnd() {
    setIsPlaying(false);
    for (let index = 0; index < 2000 && advance(); index += 1) {
      // Keep a bounded trace so a long-running example cannot flood the page.
    }
  }

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      if (!advance()) setIsPlaying(false);
    }, speed);
    return () => window.clearInterval(timer);
  }, [advance, isPlaying, speed]);

  useEffect(() => {
    const pausePlayback = () => setIsPlaying(false);
    const pauseWhenHidden = () => {
      if (document.visibilityState === 'hidden') pausePlayback();
    };
    document.addEventListener('visibilitychange', pauseWhenHidden);
    window.addEventListener('pagehide', pausePlayback);
    return () => {
      document.removeEventListener('visibilitychange', pauseWhenHidden);
      window.removeEventListener('pagehide', pausePlayback);
    };
  }, []);

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncPreference = () => {
      setPrefersReducedMotion(preference.matches);
      if (preference.matches) setIsPlaying(false);
    };
    syncPreference();
    preference.addEventListener('change', syncPreference);
    return () => preference.removeEventListener('change', syncPreference);
  }, []);

  const lineCount = Math.max(1, code.split('\n').length);
  const arrayVariables = currentFrame
    ? Object.entries(currentFrame.variables).filter((entry): entry is [string, unknown[]] => Array.isArray(entry[1]) && !entry[1].some(Array.isArray))
    : [];
  const gridVariables = currentFrame
    ? Object.entries(currentFrame.variables).filter((entry): entry is [string, unknown[][]] => Array.isArray(entry[1]) && entry[1].length > 0 && entry[1].every(Array.isArray))
    : [];

  if (example.executionMode === 'read-only') {
    return (
      <section aria-labelledby={headingId} className="space-y-4 border border-slate-300 bg-white p-4 sm:p-5">
        <div>
          <h2 id={headingId} className="text-lg font-bold text-slate-900">表記を読んで追跡する</h2>
          <p className="mt-1 text-sm leading-6 text-slate-700">{example.predictPrompt}</p>
        </div>
        <p className="border border-amber-400 bg-amber-50 p-3 text-sm leading-6 text-slate-900">読解専用：{example.executionNotice}</p>
        <pre className="overflow-x-auto border border-slate-300 bg-slate-50 p-4 font-mono text-sm leading-6 text-slate-900"><code>{example.code}</code></pre>
        {example.functionTrace && example.functionTrace.length > 0 && (
          <section aria-label="関数呼び出しの読み取り表" className="space-y-2 border-t border-slate-300 pt-4">
            <h3 className="font-bold text-slate-900">関数呼び出しの読み取り</h3>
            <p className="text-sm leading-6 text-slate-700">問題文の仕様から整理した読解用の表です。ランナーの実行履歴ではありません。</p>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-sm">
                <thead className="bg-slate-100">
                  <tr>
                    <th scope="col" className="border border-slate-300 p-2">呼び出し順</th>
                    <th scope="col" className="border border-slate-300 p-2">関数</th>
                    <th scope="col" className="border border-slate-300 p-2">引数</th>
                    <th scope="col" className="border border-slate-300 p-2">関数内の処理</th>
                    <th scope="col" className="border border-slate-300 p-2">戻り値</th>
                  </tr>
                </thead>
                <tbody>
                  {example.functionTrace.map((frame, index) => (
                    <tr key={`${frame.call}-${index}`}>
                      <td className="border border-slate-300 p-2">{index + 1}</td>
                      <th scope="row" className="border border-slate-300 p-2 font-mono">
                        <span className={frame.depth > 0 ? 'ml-4 inline-block' : undefined}>{frame.call}</span>
                      </th>
                      <td className="border border-slate-300 p-2">{frame.arguments}</td>
                      <td className="border border-slate-300 p-2">{frame.localWork}</td>
                      <td className="border border-slate-300 p-2 font-mono">{frame.returnValue}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}
        <p id={promptId} className="text-sm leading-6 text-slate-700">考えてみよう：{example.tryPrompt}</p>
      </section>
    );
  }

  return (
    <section aria-labelledby={headingId} className="space-y-4 border border-slate-300 bg-white p-4 sm:p-5">
      <div>
        <h2 id={headingId} className="text-lg font-bold text-slate-900">動かして確かめる</h2>
        <p className="mt-1 text-sm leading-6 text-slate-700">{example.predictPrompt}</p>
      </div>
      <label className="block text-sm font-semibold text-slate-800" htmlFor={codeId}>擬似言語コード</label>
      {(example.indexBase === 1 || code.includes('[')) && <fieldset className="border border-slate-300 bg-slate-50 p-3"><legend className="px-1 text-sm font-semibold">配列の添字起点</legend><div className="flex flex-wrap gap-4 text-sm"><label className="flex min-h-11 items-center gap-2"><input type="radio" name={`lesson-index-base-${id}`} checked={indexBase === 0} onChange={() => { setIndexBase(0); reset(); }} />0から数える</label><label className="flex min-h-11 items-center gap-2"><input type="radio" name={`lesson-index-base-${id}`} checked={indexBase === 1} onChange={() => { setIndexBase(1); reset(); }} />1から数える</label></div></fieldset>}
      <textarea
        id={codeId}
        value={code}
        onChange={(event) => { setCode(event.target.value); reset(); }}
        spellCheck={false}
        rows={Math.min(12, Math.max(4, lineCount))}
        className="block w-full resize-y border border-slate-400 bg-slate-50 p-3 font-mono text-sm leading-6 text-slate-900 focus-visible:outline-2 focus-visible:outline-blue-700"
        aria-describedby={promptId}
      />
      <p id={promptId} className="text-sm leading-6 text-slate-700">試してみよう：{example.tryPrompt}</p>
      <div className="flex flex-wrap gap-2">
        <button type="button" onClick={() => { setIsPlaying(false); reset(); }} className="retro-btn-classic">最初から</button>
        <button type="button" onClick={() => moveTo(0)} disabled={cursor <= 0} className="retro-btn-classic disabled:opacity-50">先頭へ</button>
        <button type="button" onClick={() => moveTo(cursor - 1)} disabled={cursor <= 0} className="retro-btn-classic disabled:opacity-50">1行戻る</button>
        <button type="button" onClick={advance} disabled={(isFinished && cursor >= frames.length - 1) || Boolean(error)} className="retro-btn-classic disabled:cursor-not-allowed disabled:opacity-50">1行進む</button>
        <button type="button" onClick={() => setIsPlaying((playing) => !playing)} disabled={prefersReducedMotion || isFinished && cursor >= frames.length - 1 || Boolean(error)} className="retro-btn-classic disabled:opacity-50">{isPlaying ? '一時停止' : '再生'}</button>
        <button type="button" onClick={runToEnd} disabled={(isFinished && cursor >= frames.length - 1) || Boolean(error)} className="retro-btn-classic disabled:cursor-not-allowed disabled:opacity-50">最後まで実行</button>
        <label className="flex min-h-11 items-center gap-2 text-sm font-semibold">速度<select aria-label="再生速度" value={speed} onChange={(event) => setSpeed(Number(event.target.value))} className="border border-slate-400 bg-white px-2 py-2"><option value={1000}>遅い</option><option value={500}>標準</option><option value={200}>速い</option></select></label>
      </div>
      {prefersReducedMotion && <p className="text-sm leading-6 text-slate-700">端末の動きを減らす設定に合わせて連続再生を停止しています。「1行進む」で確認できます。</p>}
      <label className="flex items-center gap-3 text-sm" htmlFor={tracePositionId}><span>履歴</span><input id={tracePositionId} type="range" min={0} max={Math.max(0, frames.length - 1)} value={Math.max(0, cursor)} disabled={frames.length < 2} onChange={(event) => moveTo(Number(event.target.value))} className="min-w-0 flex-1 accent-blue-700" /><span>{cursor + 1} / {frames.length}</span></label>
      {frames.length > 0 && <details className="border border-slate-300 bg-white p-3"><summary className="cursor-pointer font-semibold text-slate-900">実行トレース（実際に通った行）</summary><div className="mt-3 max-h-80 overflow-auto"><table className="w-full border-collapse text-left text-sm"><thead className="sticky top-0 bg-slate-100"><tr><th scope="col" className="border border-slate-300 p-2">手順</th><th scope="col" className="border border-slate-300 p-2">行</th><th scope="col" className="border border-slate-300 p-2">条件判定</th><th scope="col" className="border border-slate-300 p-2">変数の変化</th><th scope="col" className="border border-slate-300 p-2">出力</th></tr></thead><tbody>{frames.map((frame, frameIndex) => { const previous = frames[frameIndex - 1]; const changed = Object.entries(frame.variables).filter(([name, value]) => !previous || displayValue(previous.variables[name]) !== displayValue(value)).map(([name, value]) => `${name}=${displayValue(value)}`); const priorOutputCount = previous?.output.length ?? 0; const outputDelta = frame.output.slice(priorOutputCount); return <tr key={frameIndex} aria-current={cursor === frameIndex ? 'step' : undefined} className={cursor === frameIndex ? 'bg-amber-100' : 'hover:bg-gray-50'}><td className="border border-slate-300 p-1"><button type="button" onClick={() => moveTo(frameIndex)} aria-label={`手順${frameIndex + 1}、${frame.line + 1}行目へ移動`} className="min-h-9 min-w-12 underline focus-visible:outline-2">{frameIndex + 1}</button></td><td className="border border-slate-300 p-2">{frame.line + 1}</td><td className="border border-slate-300 p-2">{frame.branch === undefined ? '—' : frame.branch ? '成立' : '不成立'}</td><td className="border border-slate-300 p-2 font-mono">{changed.length ? changed.join(', ') : '変化なし'}</td><td className="border border-slate-300 p-2 font-mono">{outputDelta.length ? outputDelta.join(' / ') : '—'}</td></tr>; })}</tbody></table></div><p className="mt-2 text-xs text-slate-600">記録済みの最大200手順を表示します。クリックすると同じ実行履歴の状態へ戻ります。</p></details>}
      {example.timeAxis && <TimelineVisualizer frames={frames.slice(0, cursor + 1)} code={code} config={example.timeAxis} isFinished={isFinished} />}
      <p aria-live="polite" className="text-sm text-slate-700">{error ? `実行エラー：${error}` : isFinished ? '実行が終わりました。' : currentFrame ? `${currentFrame.line + 1}行目を実行しました。${currentOutputDelta.length ? ` 表示結果：${currentOutputDelta.join('、')}` : ''}` : 'まだ実行していません。'}</p>
      <div className="grid gap-4 md:grid-cols-2">
        <section aria-label="実行位置" className="min-w-0 border border-slate-300 bg-slate-50 p-3">
          <h3 className="font-bold text-slate-900">実行行</h3>
          <ol className="mt-2 space-y-1 overflow-x-auto font-mono text-sm">
            {code.split('\n').map((line, index) => (
              <li key={index} aria-current={currentFrame?.line === index ? 'step' : undefined} className={`min-w-max px-2 py-1 ${currentFrame?.line === index ? 'bg-amber-100 font-bold text-slate-950' : 'text-slate-700'}`}>
                <span className="mr-3 inline-block w-5 text-right text-slate-500">{index + 1}</span>{line || ' '}
              </li>
            ))}
          </ol>
        </section>
        <section aria-label="変数の値" className="min-w-0 border border-slate-300 bg-slate-50 p-3">
          <h3 className="font-bold text-slate-900">変数</h3>
          {currentFrame && Object.keys(currentFrame.variables).length > 0 ? (
            <dl className="mt-2 space-y-1 text-sm">
              {Object.entries(currentFrame.variables).map(([name, value]) => <div key={name} className="flex gap-2"><dt className="font-mono font-bold">{name}</dt><dd className="break-all font-mono">{displayValue(value)}</dd></div>)}
            </dl>
          ) : <p className="mt-2 text-sm text-slate-600">変数はまだありません。</p>}
        </section>
      </div>
      {arrayVariables.length > 0 && <section aria-label="配列の値" className="border border-slate-300 bg-slate-50 p-3"><h3 className="font-bold text-slate-900">配列</h3><div className="mt-3 space-y-3">{arrayVariables.map(([name, values]) => <div key={name}><p className="font-mono text-sm font-semibold">{name}</p><ol className="mt-1 flex max-w-full gap-1 overflow-x-auto pb-1">{values.map((value, index) => <li key={index} className="min-w-16 border border-slate-400 bg-white text-center"><span className="block border-b border-slate-300 bg-slate-100 px-2 py-1 text-xs text-slate-700">添字 {index + indexBase}</span><span className="block px-3 py-2 font-mono text-sm font-bold text-slate-900">{displayValue(value)}</span></li>)}</ol></div>)}</div></section>}
      {gridVariables.length > 0 && <section aria-label="二次元配列の表" className="border border-slate-300 bg-slate-50 p-3"><h3 className="font-bold text-slate-900">二次元配列</h3><div className="mt-3 space-y-4">{gridVariables.map(([name, rows]) => <div key={name} className="max-w-full overflow-x-auto"><p className="mb-1 font-mono text-sm font-semibold">{name}</p><table className="border-collapse text-center text-sm"><thead><tr><th scope="col" className="border border-slate-400 bg-slate-100 px-2 py-1">行＼列</th>{(rows[0] ?? []).map((_, column) => <th scope="col" key={column} className="border border-slate-400 bg-slate-100 px-3 py-1">{column + indexBase}</th>)}</tr></thead><tbody>{rows.map((row, rowIndex) => <tr key={rowIndex}><th scope="row" className="border border-slate-400 bg-slate-100 px-3 py-1">{rowIndex + indexBase}</th>{row.map((value, column) => <td key={column} className="border border-slate-400 bg-white px-3 py-2 font-mono">{displayValue(value)}</td>)}</tr>)}</tbody></table></div>)}</div></section>}
      <section aria-label="実行結果" className="border border-slate-300 bg-slate-50 p-3">
        <h3 className="font-bold text-slate-900">表示結果</h3>
        {output.length ? <ol className="mt-2 space-y-1 font-mono text-sm">{output.map((line, index) => <li key={`${index}-${line}`}>{line}</li>)}</ol> : <p className="mt-2 text-sm text-slate-600">表示結果はまだありません。</p>}
      </section>
    </section>
  );
}
