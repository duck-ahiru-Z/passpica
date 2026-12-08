'use client';

import { useState } from 'react';
import Link from 'next/link';
import type { ComprehensiveProblem } from '@/src/data/information-programming/comprehensive';
import { getInformationProgrammingOptionOrder } from '@/src/lib/informationProgrammingOptions';
import { LessonWorkbench } from './LessonWorkbench';

export function ComprehensivePractice({ problems }: { problems: ComprehensiveProblem[] }) {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState<Record<string, boolean>>({});
  const [showSolutions, setShowSolutions] = useState<Record<string, boolean>>({});
  return <main className="max-w-6xl mx-auto px-4 py-8 space-y-6 text-slate-800 font-sans">
    <div className="space-y-5">
      <nav aria-label="パンくずリスト" className="text-xs text-slate-600"><Link href="/">トップ</Link> &gt; <Link href="/learn">学習室</Link> &gt; <Link href="/learn/information/programming">情報I プログラミング</Link> &gt; 総合演習</nav>
      <header className="border-b border-gray-300 pb-3">
        <h1 className="text-xl font-bold my-2 sm:text-2xl">共通テスト形式の総合問題</h1>
        <p className="text-sm leading-6">各題の問題文と表を読み、コードを実行する前に答えを選びます。提出すると正答と根拠が表示されます。目安時間は学習用の設定で、公式の配点や出題予測ではありません。</p>
      </header>
      {problems.map((problem) => <article key={problem.id} className="space-y-4 border-t border-gray-300 pt-5">
        <header><p className="text-xs font-semibold text-slate-600">{problem.id}　目安 {problem.minutes} 分　{problem.focus}</p><h2 className="mt-1 text-lg font-bold">{problem.title}</h2><p className="mt-2 text-sm leading-6">{problem.statement}</p></header>
        <pre className="overflow-x-auto border border-slate-300 bg-slate-50 p-3 text-sm leading-6"><code>{problem.table.join('\n')}</code></pre>
        <ol className="space-y-4">
          {problem.questions.map((question, qi) => {
            const optionOrder = getInformationProgrammingOptionOrder(question.id, question.options.length);
            const correctOptionIndex = optionOrder.indexOf(question.answerIndex);
            return (
              <li key={question.id} className="border-t border-slate-200 pt-3">
                <p className="text-sm font-semibold">{qi + 1}. {question.prompt}</p>
                <fieldset className="mt-2 space-y-1">
                  <legend className="sr-only">{question.prompt}</legend>
                  {optionOrder.map((sourceOptionIndex, optionIndex) => (
                    <label key={question.options[sourceOptionIndex]} className="flex min-h-10 cursor-pointer items-center gap-2 px-2 hover:bg-gray-50">
                      <input
                        type="radio"
                        name={question.id}
                        value={optionIndex}
                        disabled={submitted[problem.id]}
                        checked={answers[question.id] === optionIndex}
                        onChange={() => setAnswers((current) => ({ ...current, [question.id]: optionIndex }))}
                      />
                      {question.options[sourceOptionIndex]}
                    </label>
                  ))}
                </fieldset>
                {submitted[problem.id] && (
                  <p className={`mt-2 text-sm leading-6 ${answers[question.id] === correctOptionIndex ? 'text-green-800' : 'text-red-800'}`}>
                    {answers[question.id] === correctOptionIndex ? '正解。' : `不正解。正答: ${question.options[question.answerIndex]}。`}
                    {question.explanation}
                  </p>
                )}
              </li>
            );
          })}
        </ol>
        {!submitted[problem.id] && <button type="button" disabled={problem.questions.some((question) => answers[question.id] === undefined)} onClick={() => setSubmitted((current) => ({ ...current, [problem.id]: true }))} className="retro-btn-classic disabled:cursor-not-allowed disabled:opacity-50">この題を提出</button>}
        {submitted[problem.id] && <div className="border-t border-slate-300 pt-4"><button type="button" onClick={() => setShowSolutions((current) => ({ ...current, [problem.id]: !current[problem.id] }))} aria-expanded={Boolean(showSolutions[problem.id])} className="retro-btn-classic">{showSolutions[problem.id] ? '実行例を閉じる' : '提出後に実行例を確認'}</button>{showSolutions[problem.id] && <div className="mt-4"><LessonWorkbench example={problem.example} /></div>}</div>}
      </article>)}
      <p className="text-sm text-slate-600">問題・表・解説は独自作成です。実際の試験問題や公式資料の転載ではありません。</p>
    </div>
  </main>;
}
