'use client';

import { useRef, useState } from 'react';
import { createPseudoLangRunner } from '@/src/lib/pseudoLangRunner';
import type { LessonExample } from '@/src/data/information-programming/types';

type TraceFrame = { line: number; variables: Record<string, unknown>; output: string[] };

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
  const [code, setCode] = useState(example.code);
  const [indexBase, setIndexBase] = useState<0 | 1>(example.indexBase);
  const [frames, setFrames] = useState<TraceFrame[]>([]);
  const [output, setOutput] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [isFinished, setIsFinished] = useState(false);
  const generatorRef = useRef<Generator | null>(null);
  const outputBufferRef = useRef<string[]>([]);
  const currentFrame = frames.at(-1);

  function reset() {
    generatorRef.current = null;
    outputBufferRef.current = [];
    setFrames([]);
    setOutput([]);
    setError(null);
    setIsFinished(false);
  }

  function advance() {
    if (isFinished || error) return false;
    try {
      if (!generatorRef.current) {
        outputBufferRef.current = [];
        generatorRef.current = createPseudoLangRunner(code, example.input, indexBase === 1, outputBufferRef);
      }
      const result = generatorRef.current.next();
      setOutput([...outputBufferRef.current]);
      if (result.done) {
        generatorRef.current = null;
        setIsFinished(true);
        return false;
      }
      const event = result.value as { line: number; getVars: () => Record<string, unknown> };
      setFrames((current) => [...current.slice(-199), {
        line: event.line,
        variables: copyVariables(event.getVars()),
        output: [...outputBufferRef.current],
      }]);
      return true;
    } catch (cause) {
      generatorRef.current = null;
      setError(cause instanceof Error ? cause.message : 'プログラムを実行できませんでした。');
      return false;
    }
  }

  function runToEnd() {
    for (let index = 0; index < 2000 && advance(); index += 1) {
      // Keep a bounded trace so a long-running example cannot flood the page.
    }
  }

  const lineCount = Math.max(1, code.split('\n').length);

  return (
    <section aria-labelledby="example-heading" className="space-y-4 rounded-xl border border-slate-300 bg-white p-4 sm:p-5">
      <div>
        <h2 id="example-heading" className="text-lg font-bold text-slate-900">動かして確かめる</h2>
        <p className="mt-1 text-sm leading-6 text-slate-700">{example.predictPrompt}</p>
      </div>
      <label className="block text-sm font-semibold text-slate-800" htmlFor="lesson-code">擬似言語コード</label>
      {(example.indexBase === 1 || code.includes('[')) && <fieldset className="rounded border border-slate-300 bg-slate-50 p-3"><legend className="px-1 text-sm font-semibold">配列の添字起点</legend><div className="flex flex-wrap gap-4 text-sm"><label className="flex min-h-11 items-center gap-2"><input type="radio" name="lesson-index-base" checked={indexBase === 0} onChange={() => { setIndexBase(0); reset(); }} />0から数える</label><label className="flex min-h-11 items-center gap-2"><input type="radio" name="lesson-index-base" checked={indexBase === 1} onChange={() => { setIndexBase(1); reset(); }} />1から数える</label></div></fieldset>}
      <textarea
        id="lesson-code"
        value={code}
        onChange={(event) => { setCode(event.target.value); reset(); }}
        spellCheck={false}
        rows={Math.min(12, Math.max(4, lineCount))}
        className="block w-full resize-y rounded border border-slate-400 bg-slate-50 p-3 font-mono text-sm leading-6 text-slate-900 focus-visible:outline-2 focus-visible:outline-blue-700"
        aria-describedby="lesson-try-prompt"
      />
      <p id="lesson-try-prompt" className="text-sm leading-6 text-slate-700">試してみよう：{example.tryPrompt}</p>
      <div className="flex flex-wrap gap-2">
        <button type="button" onClick={() => { reset(); }} className="min-h-11 rounded border border-slate-500 bg-white px-4 py-2 text-sm font-bold text-slate-800 hover:bg-slate-100">最初から</button>
        <button type="button" onClick={advance} disabled={isFinished || Boolean(error)} className="min-h-11 rounded border border-blue-700 bg-blue-700 px-4 py-2 text-sm font-bold text-white hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-50">1行進む</button>
        <button type="button" onClick={runToEnd} disabled={isFinished || Boolean(error)} className="min-h-11 rounded border border-slate-500 bg-slate-100 px-4 py-2 text-sm font-bold text-slate-900 hover:bg-slate-200 disabled:cursor-not-allowed disabled:opacity-50">最後まで実行</button>
      </div>
      <p aria-live="polite" className="text-sm text-slate-700">{error ? `実行エラー：${error}` : isFinished ? '実行が終わりました。' : currentFrame ? `${currentFrame.line + 1}行目を実行しました。` : 'まだ実行していません。'}</p>
      <div className="grid gap-4 md:grid-cols-2">
        <section aria-label="実行位置" className="min-w-0 rounded border border-slate-300 bg-slate-50 p-3">
          <h3 className="font-bold text-slate-900">実行行</h3>
          <ol className="mt-2 space-y-1 overflow-x-auto font-mono text-sm">
            {code.split('\n').map((line, index) => (
              <li key={index} aria-current={currentFrame?.line === index ? 'step' : undefined} className={`min-w-max px-2 py-1 ${currentFrame?.line === index ? 'bg-amber-100 font-bold text-slate-950' : 'text-slate-700'}`}>
                <span className="mr-3 inline-block w-5 text-right text-slate-500">{index + 1}</span>{line || ' '}
              </li>
            ))}
          </ol>
        </section>
        <section aria-label="変数の値" className="min-w-0 rounded border border-slate-300 bg-slate-50 p-3">
          <h3 className="font-bold text-slate-900">変数</h3>
          {currentFrame && Object.keys(currentFrame.variables).length > 0 ? (
            <dl className="mt-2 space-y-1 text-sm">
              {Object.entries(currentFrame.variables).map(([name, value]) => <div key={name} className="flex gap-2"><dt className="font-mono font-bold">{name}</dt><dd className="break-all font-mono">{displayValue(value)}</dd></div>)}
            </dl>
          ) : <p className="mt-2 text-sm text-slate-600">変数はまだありません。</p>}
        </section>
      </div>
      <section aria-label="実行結果" className="rounded border border-slate-300 bg-slate-50 p-3">
        <h3 className="font-bold text-slate-900">表示結果</h3>
        {output.length ? <ol aria-live="polite" className="mt-2 space-y-1 font-mono text-sm">{output.map((line, index) => <li key={`${index}-${line}`}>{line}</li>)}</ol> : <p className="mt-2 text-sm text-slate-600">表示結果はまだありません。</p>}
      </section>
    </section>
  );
}
