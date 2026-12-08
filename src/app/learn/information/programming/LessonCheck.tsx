'use client';

import { useState } from 'react';
import type { AssessmentQuestion } from '@/src/data/information-programming/types';

export function LessonCheck({ questions, heading = '確認問題' }: { questions: AssessmentQuestion[]; heading?: string }) {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  if (!questions.length) return null;
  return (
    <section aria-labelledby="check-heading" className="space-y-5 border-t border-slate-300 pt-6">
      <h2 id="check-heading" className="text-xl font-bold text-slate-900">{heading}</h2>
      {questions.map((question, questionIndex) => {
        const chosen = answers[question.id];
        return (
          <fieldset key={question.id} className="rounded border border-slate-300 bg-white p-4">
            <legend className="px-1 font-bold text-slate-900">問{questionIndex + 1}　{question.prompt}</legend>
            <div className="mt-2 space-y-2">
              {question.options.map((option, optionIndex) => (
                <label key={option} className="flex min-h-11 cursor-pointer items-center gap-3 rounded px-2 py-1 text-sm text-slate-800 hover:bg-slate-50">
                  <input type="radio" name={question.id} value={optionIndex} checked={chosen === optionIndex} onChange={() => setAnswers((current) => ({ ...current, [question.id]: optionIndex }))} />
                  <span>{option}</span>
                </label>
              ))}
            </div>
            {chosen !== undefined && <p aria-live="polite" className={`mt-3 rounded border p-3 text-sm leading-6 ${chosen === question.answerIndex ? 'border-emerald-700 bg-emerald-50 text-emerald-950' : 'border-amber-700 bg-amber-50 text-amber-950'}`}>{chosen === question.answerIndex ? '正解です。' : 'もう一度考えてみましょう。'} {question.explanation}</p>}
          </fieldset>
        );
      })}
    </section>
  );
}
