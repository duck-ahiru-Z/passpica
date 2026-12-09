'use client';

import { useId, useState } from 'react';
import type { AssessmentQuestion } from '@/src/data/information-programming/types';
import { getInformationProgrammingOptionOrder } from '@/src/lib/informationProgrammingOptions';

export function LessonCheck({ questions, heading = '確認問題' }: { questions: AssessmentQuestion[]; heading?: string }) {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const headingId = useId();
  if (!questions.length) return null;
  return (
    <section aria-labelledby={headingId} className="space-y-5 border-t border-slate-300 pt-6">
      <h2 id={headingId} className="text-xl font-bold text-slate-900">{heading}</h2>
      {questions.map((question, questionIndex) => {
        const chosen = answers[question.id];
        const optionOrder = getInformationProgrammingOptionOrder(question.id, question.options.length);
        const correctOptionIndex = optionOrder.indexOf(question.answerIndex);
        return (
          <fieldset key={question.id} className="border border-slate-300 bg-gray-50 p-4">
            <legend className="px-1 font-bold text-slate-900">問{questionIndex + 1}　{question.prompt}</legend>
            <div className="mt-2 space-y-2">
              {optionOrder.map((sourceOptionIndex, optionIndex) => (
                <label key={question.options[sourceOptionIndex]} className="flex min-h-11 cursor-pointer items-center gap-3 px-2 py-1 text-sm text-slate-800 hover:bg-gray-100">
                  <input type="radio" name={question.id} value={optionIndex} checked={chosen === optionIndex} onChange={() => setAnswers((current) => ({ ...current, [question.id]: optionIndex }))} />
                  <span>{question.options[sourceOptionIndex]}</span>
                </label>
              ))}
            </div>
            {chosen !== undefined && <p aria-live="polite" className={`mt-3 border p-3 text-sm leading-6 ${chosen === correctOptionIndex ? 'border-emerald-700 bg-emerald-50 text-emerald-950' : 'border-amber-700 bg-amber-50 text-amber-950'}`}>{chosen === correctOptionIndex ? '正解です。' : 'もう一度考えてみましょう。'} {question.explanation}</p>}
          </fieldset>
        );
      })}
    </section>
  );
}
