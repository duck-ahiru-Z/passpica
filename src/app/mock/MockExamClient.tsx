'use client';

import Link from 'next/link';
import { useEffect, useMemo, useRef, useState } from 'react';
import type { MockScore, PublicRound } from '@/src/lib/mockExams/scoring';
import { normalizeMark } from '@/src/lib/mockExams/scoring';

type Participation = 'not-consented' | 'unavailable' | 'saved' | 'duplicate' | 'rate-limited' | 'error';
type SavedAttempt = MockScore & { attemptId: string; submittedAt: string; participation: Participation };
type StatsResponse = {
  available: boolean;
  reason?: string;
  count?: number;
  detailed?: boolean;
  average?: number;
  median?: number;
  minimum?: number;
  maximum?: number;
  standardDeviation?: number;
  rank?: number;
  upperPercent?: number;
  deviation?: number | null;
  distribution?: Array<{ label: string; count: number }>;
  sections?: Array<{ id: string; average: number }>;
};

const DRAFT_PREFIX = 'passpica:mock:v1:draft:';
const RESULT_PREFIX = 'passpica:mock:v1:result:';
const ANONYMOUS_ID_KEY = 'passpica:mock:v1:anonymous-id';
const SECTION_LABELS: Record<string, string> = { '1': '第1問', '2A': '第2問A', '2B': '第2問B', '3': '第3問', '4': '第4問' };
const MARK_CHOICES = '0123456789abcdef';

function getDraftKey(round: PublicRound) {
  return `${DRAFT_PREFIX}${round.id}:${round.version}`;
}

function getAnonymousId() {
  const existing = window.localStorage.getItem(ANONYMOUS_ID_KEY);
  if (existing) return existing;
  const created = window.crypto.randomUUID();
  window.localStorage.setItem(ANONYMOUS_ID_KEY, created);
  return created;
}

function saveAttempt(attempt: SavedAttempt) {
  window.localStorage.setItem(`${RESULT_PREFIX}${attempt.roundId}:${attempt.version}:${attempt.attemptId}`, JSON.stringify(attempt));
}

function LocalResultsReader({ onLoad }: { onLoad: (items: SavedAttempt[]) => void }) {
  useEffect(() => {
    const items: SavedAttempt[] = [];
    try {
      for (let index = 0; index < window.localStorage.length; index += 1) {
        const key = window.localStorage.key(index);
        if (!key?.startsWith(RESULT_PREFIX)) continue;
        const value = JSON.parse(window.localStorage.getItem(key) ?? 'null') as SavedAttempt | null;
        if (value?.attemptId && value.roundId && value.version && Array.isArray(value.sections)) items.push(value);
      }
    } catch {
      // Private-browsing storage can be disabled; the list stays empty and the page remains usable.
    }
    onLoad(items.sort((a, b) => b.submittedAt.localeCompare(a.submittedAt)));
  }, [onLoad]);
  return null;
}

export function MockExamStatistics({ roundId, version, score }: { roundId: string; version: string; score?: number }) {
  const [stats, setStats] = useState<StatsResponse | null>(null);
  const [failed, setFailed] = useState(false);
  const query = new URLSearchParams({ version });
  if (score !== undefined) query.set('score', String(score));
  const queryString = query.toString();

  useEffect(() => {
    let active = true;
    fetch(`/api/mock-exams/${roundId}/stats?${queryString}`)
      .then(async (response) => {
        if (!response.ok) throw new Error('stats unavailable');
        return await response.json() as StatsResponse;
      })
      .then((data) => { if (active) setStats(data); })
      .catch(() => { if (active) setFailed(true); });
    return () => { active = false; };
  }, [roundId, queryString]);

  if (failed) return <p role="status" className="text-sm text-slate-700">全体集計を読み込めませんでした。個人の採点結果には影響しません。</p>;
  if (!stats) return <p role="status" className="text-sm text-slate-600">全体集計を確認しています。</p>;
  if (!stats.available) return <p role="status" className="text-sm text-slate-700">全体集計は準備中です。端末内での下書きと個人採点は利用できます。</p>;
  if (!stats.detailed) return <p className="text-sm text-slate-700">任意参加の登録者：{stats.count ?? 0}人。10人に達するまでは人数以外の統計を表示しません。</p>;

  const maxBar = Math.max(1, ...(stats.distribution ?? []).map((item) => item.count));
  return (
    <section aria-labelledby="mock-statistics-heading" className="space-y-3 border-t border-gray-300 pt-4">
      <h2 id="mock-statistics-heading" className="font-bold text-slate-900">任意参加者の参考統計</h2>
      <p className="text-xs leading-5 text-slate-600">全国順位ではありません。登録者 {stats.count} 人の過去12か月の参考値です。</p>
      <dl className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm sm:grid-cols-3">
        <div><dt className="text-slate-600">平均点</dt><dd className="font-semibold">{stats.average?.toFixed(1)}点</dd></div>
        <div><dt className="text-slate-600">中央値</dt><dd className="font-semibold">{stats.median?.toFixed(1)}点</dd></div>
        <div><dt className="text-slate-600">最低〜最高</dt><dd className="font-semibold">{stats.minimum}〜{stats.maximum}点</dd></div>
        {score !== undefined && <div><dt className="text-slate-600">参考順位</dt><dd className="font-semibold">{stats.rank}位相当 / {stats.count}人</dd></div>}
        {score !== undefined && <div><dt className="text-slate-600">自分より高得点の登録者割合</dt><dd className="font-semibold">{stats.upperPercent?.toFixed(1)}%</dd></div>}
        {score !== undefined && stats.deviation !== null && stats.deviation !== undefined && <div><dt className="text-slate-600">偏差値の参考値</dt><dd className="font-semibold">{stats.deviation.toFixed(1)}</dd></div>}
      </dl>
      {score !== undefined && <p className="text-xs leading-5 text-slate-600">順位相当は「1＋今回の得点より高い登録者数」、割合は「今回の得点より高い登録者数÷登録者数」です。同点は同順位で、登録済みの実順位ではありません。偏差値は母標準偏差が0でないときのみ表示します。</p>}
      <div>
        <h3 className="text-sm font-semibold">得点分布（10点ごと）</h3>
        <ol className="mt-2 space-y-1">
          {(stats.distribution ?? []).map((item) => (
            <li key={item.label} className="grid grid-cols-[4.5rem_1fr_2.5rem] items-center gap-2 text-xs">
              <span>{item.label}</span>
              <span className="h-3 border border-slate-300 bg-white" aria-hidden="true"><span className="block h-full bg-slate-500" style={{ width: `${item.count / maxBar * 100}%` }} /></span>
              <span className="text-right">{item.count}人</span>
            </li>
          ))}
        </ol>
      </div>
      <div>
        <h3 className="text-sm font-semibold">大問別平均点</h3>
        <ul className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-sm">
          {(stats.sections ?? []).map((section) => <li key={section.id}>{SECTION_LABELS[section.id] ?? section.id} {section.average.toFixed(1)}点</li>)}
        </ul>
      </div>
    </section>
  );
}

export function MockExamAnswerSheet({ round }: { round: PublicRound }) {
  const allSlots = useMemo(() => round.sections.flatMap((section) => section.slots), [round.sections]);
  const answerRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [activeIndex, setActiveIndex] = useState(0);
  const [ready, setReady] = useState(false);
  const [storageWarning, setStorageWarning] = useState(false);
  const [participate, setParticipate] = useState(false);
  const [reviewing, setReviewing] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    queueMicrotask(() => {
      if (!active) return;
      try {
        const raw = window.localStorage.getItem(getDraftKey(round));
        if (raw) {
          const saved = JSON.parse(raw) as Record<string, unknown>;
          const restored: Record<string, string> = {};
          for (const slot of allSlots) {
            const value = normalizeMark(saved[slot]);
            if (value) restored[slot] = value;
          }
          setAnswers(restored);
        }
      } catch {
        setStorageWarning(true);
      } finally {
        setReady(true);
      }
    });
    return () => { active = false; };
  }, [allSlots, round]);

  useEffect(() => {
    if (!ready) return;
    const timer = window.setTimeout(() => {
      try {
        window.localStorage.setItem(getDraftKey(round), JSON.stringify(answers));
      } catch {
        setStorageWarning(true);
      }
    }, 250);
    return () => window.clearTimeout(timer);
  }, [answers, ready, round]);

  const answeredCount = allSlots.reduce((count, slot) => count + (answers[slot] ? 1 : 0), 0);
  const emptyCount = allSlots.length - answeredCount;
  const activeSlot = allSlots[activeIndex];
  const activeSection = round.sections.find((section) => section.slots.includes(activeSlot));
  const activeLabel = activeSection ? `${activeSection.label} ${activeSlot.split(':').slice(1).join(':')}` : '解答欄';

  function moveFocus(index: number) {
    const next = Math.max(0, Math.min(allSlots.length - 1, index));
    setActiveIndex(next);
    answerRefs.current[next]?.focus();
  }

  function updateAnswer(slot: string, index: number, raw: string) {
    const mark = normalizeMark(raw);
    if (mark === null) {
      setError('入力できるのは0〜9、a〜fのいずれか1文字です。');
      return;
    }
    setError('');
    setAnswers((current) => {
      const next = { ...current };
      if (mark) next[slot] = mark;
      else delete next[slot];
      return next;
    });
    if (mark && index < allSlots.length - 1) requestAnimationFrame(() => moveFocus(index + 1));
  }

  function resetDraft() {
    if (!window.confirm('この回の端末内の下書きを消します。よろしいですか。')) return;
    setAnswers({});
    setActiveIndex(0);
    setReviewing(false);
    setError('');
    try { window.localStorage.removeItem(getDraftKey(round)); } catch { setStorageWarning(true); }
  }

  async function submit() {
    setSubmitting(true);
    setError('');
    try {
      let anonymousId: string | undefined;
      if (participate) anonymousId = getAnonymousId();
      const response = await fetch(`/api/mock-exams/${round.id}/score`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ version: round.version, answers, participate, ...(anonymousId ? { anonymousId } : {}) }),
      });
      const payload = await response.json() as { score?: MockScore; participation?: Participation; error?: string };
      if (!response.ok || !payload.score || !payload.participation) throw new Error(payload.error ?? 'scoring_failed');
      const attempt: SavedAttempt = {
        ...payload.score,
        attemptId: window.crypto.randomUUID(),
        submittedAt: new Date().toISOString(),
        participation: payload.participation,
      };
      saveAttempt(attempt);
      window.localStorage.removeItem(getDraftKey(round));
      window.location.assign(`/mock/${round.id}/result/${attempt.attemptId}`);
    } catch {
      setError('採点できませんでした。入力を保ったままにしています。通信後にもう一度お試しください。');
      setSubmitting(false);
    }
  }

  if (!ready) return <p role="status" className="text-sm text-slate-700">端末内の下書きを確認しています。</p>;

  return (
    <div className="space-y-5">
      <div className="sticky top-0 z-10 space-y-2 border border-slate-300 bg-white p-3 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm font-semibold" aria-live="polite">入力済み {answeredCount} / {allSlots.length} 欄</p>
          <div className="flex gap-2">
            <button type="button" className="retro-btn-classic" onClick={resetDraft}>下書きを消去</button>
            {!reviewing && <button type="button" className="retro-btn-classic" onClick={() => setReviewing(true)}>採点前に確認</button>}
          </div>
        </div>
        {!reviewing && activeSlot && <fieldset className="border-t border-slate-300 pt-2">
          <legend aria-live="polite" className="text-xs font-semibold text-slate-700">{activeLabel} の解答を選択</legend>
          <div className="grid grid-cols-8 gap-1 sm:grid-cols-[repeat(16,minmax(0,1fr))]" role="group" aria-label={`${activeLabel}の解答記号`}>
            {Array.from(MARK_CHOICES, (mark) => <button key={mark} type="button" aria-pressed={answers[activeSlot] === mark} aria-label={`解答記号 ${mark}`} onClick={() => updateAnswer(activeSlot, activeIndex, mark)} className={`min-h-9 border px-1 font-mono text-base uppercase focus-visible:outline-2 focus-visible:outline-blue-700 ${answers[activeSlot] === mark ? 'border-blue-700 bg-blue-100 font-bold text-blue-950' : 'border-slate-400 bg-white text-slate-900 hover:bg-slate-100'}`}>{mark}</button>)}
          </div>
          <button type="button" onClick={() => updateAnswer(activeSlot, activeIndex, '')} className="mt-1 border border-slate-400 bg-white px-2 py-1 text-xs text-slate-800 hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-blue-700">この欄を消去</button>
        </fieldset>}
      </div>

      {storageWarning && <p role="status" className="border border-amber-500 bg-amber-50 p-3 text-sm">この端末ではブラウザー保存を利用できません。ページを閉じる前に採点してください。</p>}

      {reviewing ? (
        <section aria-labelledby="mock-submit-heading" className="space-y-3 border border-slate-400 bg-gray-50 p-4">
          <h2 id="mock-submit-heading" className="font-bold">採点内容の確認</h2>
          <p className="text-sm">入力済み {answeredCount} 欄、未入力 {emptyCount} 欄です。未入力を含めて採点できます。</p>
          <p className="text-sm">採点すると結果をこの端末に保存します。集計登録を選ばない場合、解答は採点処理のためサーバーへ送信しますが、集計データベースには登録しません。</p>
          <fieldset className="space-y-2 border-t border-slate-300 pt-3">
            <legend className="font-semibold">全体集計への参加（任意）</legend>
            <label className="flex items-start gap-2 text-sm leading-6">
              <input type="checkbox" checked={participate} onChange={(event) => setParticipate(event.target.checked)} className="mt-1" />
              <span>匿名の参考統計に登録します。氏名等は保存しません。保存するのは無作為ID、回と版、解答・得点です。12か月経過後は統計対象から除外し、DB利用時に削除します。この端末から登録分の削除を依頼できます。10人未満の間は人数以外を表示しません。</span>
            </label>
          </fieldset>
          <div className="flex flex-wrap gap-2">
            <button type="button" disabled={submitting} onClick={submit} className="retro-btn-classic disabled:opacity-50">{submitting ? '採点しています…' : '採点する'}</button>
            <button type="button" disabled={submitting} onClick={() => setReviewing(false)} className="retro-btn-classic">入力へ戻る</button>
          </div>
        </section>
      ) : (
        <div className="space-y-5">
          {round.sections.map((section) => (
            <fieldset key={section.id} className="border border-slate-300 bg-white p-3 sm:p-4">
              <legend className="px-1 font-bold">{section.label}</legend>
              <div className="grid grid-cols-2 gap-x-3 gap-y-2 sm:grid-cols-4 lg:grid-cols-6">
                {section.slots.map((slot) => {
                  const index = allSlots.indexOf(slot);
                  const label = slot.split(':').slice(1).join(':');
                  const isAnswered = Boolean(answers[slot]);
                  return <button key={slot} ref={(element) => { answerRefs.current[index] = element; }} type="button" aria-label={`${section.label} ${label}の解答 ${answers[slot] ?? '未選択'}`} aria-pressed={activeIndex === index} onClick={() => setActiveIndex(index)} onKeyDown={(event) => {
                    const key = event.key.toLowerCase();
                    if (/^[0-9a-f]$/.test(key)) { event.preventDefault(); updateAnswer(slot, index, key); }
                    else if (event.key === 'Backspace' || event.key === 'Delete') { event.preventDefault(); updateAnswer(slot, index, ''); }
                    else if (event.key === 'ArrowRight' || event.key === 'ArrowDown') { event.preventDefault(); moveFocus(index + 1); }
                    else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') { event.preventDefault(); moveFocus(index - 1); }
                  }} className={`flex min-h-12 items-center justify-between gap-2 border-b px-1 py-1.5 text-sm focus-visible:outline-2 focus-visible:outline-blue-700 ${activeIndex === index ? 'border-blue-700 bg-blue-50' : isAnswered ? 'border-emerald-200 bg-emerald-50 hover:bg-emerald-100' : 'border-slate-200 bg-white hover:bg-slate-50'}`}><span>{label}</span><span className={`min-w-8 border px-1 text-center font-mono text-lg uppercase ${isAnswered ? 'border-emerald-500 bg-white font-bold text-emerald-900' : 'border-slate-400 bg-white text-slate-600'}`}>{answers[slot] ?? '—'}</span></button>;
                })}
              </div>
            </fieldset>
          ))}
          <div className="flex flex-wrap gap-2 border-t border-slate-300 pt-4">
            <button type="button" onClick={() => setReviewing(true)} className="retro-btn-classic">採点前に確認</button>
            <button type="button" onClick={resetDraft} className="retro-btn-classic">下書きを消去</button>
          </div>
        </div>
      )}
      {error && <p role="alert" className="border border-red-700 bg-red-50 p-3 text-sm text-red-900">{error}</p>}
      <p className="text-xs leading-5 text-slate-600">解答欄を選んで0〜9、a〜fをキーボードで入力できます。入力すると次の欄へ進みます。上の記号ボタンからも選べます。入力済みの欄は薄い緑色で表示します。下書きはこのブラウザー内に保存します。</p>
    </div>
  );
}

export function MockExamResultsList() {
  const [items, setItems] = useState<SavedAttempt[] | null>(null);
  const [message, setMessage] = useState('');

  if (items === null) return <LocalResultsReader onLoad={setItems} />;

  async function deleteStatistics() {
    if (!window.confirm('このブラウザーの匿名IDにひもづく全模試の集計登録を削除します。端末内の個人成績は残ります。よろしいですか。')) return;
    try {
      const anonymousId = window.localStorage.getItem(ANONYMOUS_ID_KEY);
      if (!anonymousId) {
        setMessage('この端末に削除対象の匿名IDはありません。');
        return;
      }
      const response = await fetch('/api/mock-exams/participation', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ anonymousId }),
      });
      const result = await response.json() as { deleted?: boolean };
      if (!response.ok || !result.deleted) throw new Error('delete_failed');
      window.localStorage.removeItem(ANONYMOUS_ID_KEY);
      setMessage('匿名集計の登録を削除しました。端末内の個人成績は残しています。');
    } catch {
      setMessage('削除できませんでした。データベースの接続を確認して再度お試しください。');
    }
  }

  return (
    <div className="space-y-4">
      {message && <p role="status" className="border border-slate-300 bg-gray-50 p-3 text-sm">{message}</p>}
      {items.length ? (
        <ol className="space-y-2">
          {items.map((attempt) => (
            <li key={attempt.attemptId} className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-300 py-3">
              <div>
                <p className="font-semibold">第{attempt.roundId.slice(-2).replace(/^0/, '')}回　{attempt.total} / {attempt.points}点</p>
                <p className="text-xs text-slate-600">{new Date(attempt.submittedAt).toLocaleString('ja-JP')}・{attempt.participation === 'saved' ? '集計登録済み' : attempt.participation === 'not-consented' ? '集計登録なし' : '集計未登録'}</p>
              </div>
              <Link href={`/mock/${attempt.roundId}/result/${attempt.attemptId}`} className="text-sm text-blue-800 underline">結果を見る</Link>
            </li>
          ))}
        </ol>
      ) : <p className="text-sm">このブラウザーには保存済みの個人成績がありません。</p>}
      <div className="border-t border-slate-300 pt-4">
        <h2 className="font-bold">匿名集計データの削除</h2>
        <p className="mt-1 text-sm leading-6">この端末で任意参加した集計登録をすべて削除できます。端末内に保存した個人成績は別に管理され、ここでは削除しません。</p>
        <button type="button" onClick={deleteStatistics} className="retro-btn-classic mt-2">匿名集計の登録を削除</button>
      </div>
    </div>
  );
}

export function MockExamResult({ attemptId, roundId }: { attemptId: string; roundId: string }) {
  const [attempt, setAttempt] = useState<SavedAttempt | null | undefined>(undefined);
  useEffect(() => {
    let active = true;
    queueMicrotask(() => {
      if (!active) return;
      let savedAttempt: SavedAttempt | null = null;
      try {
        const prefix = `${RESULT_PREFIX}${roundId}:`;
        const keys = Array.from({ length: window.localStorage.length }, (_, index) => window.localStorage.key(index)).filter((key): key is string => Boolean(key?.startsWith(prefix)));
        for (const key of keys) {
          const candidate = JSON.parse(window.localStorage.getItem(key) ?? 'null') as SavedAttempt | null;
          if (candidate?.attemptId === attemptId) {
            savedAttempt = candidate;
            break;
          }
        }
      } catch {
        // Results are kept only on this device; an unavailable store has no server fallback.
      }
      setAttempt(savedAttempt);
    });
    return () => { active = false; };
  }, [attemptId, roundId]);

  if (attempt === undefined) return <p role="status">この端末の採点結果を読み込んでいます。</p>;
  if (!attempt) return <p className="text-sm">この結果はこの端末にありません。採点したブラウザーで開いてください。</p>;

  const statusLabel = { correct: '正解', wrong: '不正解', unanswered: '未回答', incomplete: '一部未回答（完答点なし）' };
  return (
    <div className="space-y-5">
      <section aria-labelledby="mock-total-heading" className="border-b border-slate-300 pb-4">
        <h2 id="mock-total-heading" className="text-lg font-bold">総合得点</h2>
        <p className="mt-1 text-3xl font-bold tabular-nums">{attempt.total} <span className="text-base font-normal">/ {attempt.points} 点</span></p>
        <p className="mt-1 text-sm text-slate-700">入力 {attempt.answeredCount} / {attempt.markCount} 欄</p>
        <p className="mt-2 text-sm">採点単位は全欄が順番どおり一致した場合にのみ得点します。複数欄の単位は一部正解でも部分点はありません。</p>
      </section>
      <section aria-labelledby="mock-section-heading">
        <h2 id="mock-section-heading" className="font-bold">大問別得点</h2>
        <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-sm">{attempt.sections.map((section) => <li key={section.id}>{section.label} {section.score} / {section.points}点</li>)}</ul>
      </section>
      <MockExamStatistics roundId={attempt.roundId} version={attempt.version} score={attempt.total} />
      <section aria-labelledby="mock-units-heading" className="space-y-3 border-t border-slate-300 pt-4">
        <h2 id="mock-units-heading" className="font-bold">採点単位ごとの結果</h2>
        {attempt.sections.map((section) => (
          <section key={section.id} aria-label={section.label} className="border border-slate-300 bg-white p-3">
            <h3 className="font-semibold">{section.label}</h3>
            <ol className="mt-2 divide-y divide-slate-200">
              {section.units.map((unit) => (
                <li key={unit.id} className="grid gap-1 py-2 text-sm sm:grid-cols-[1fr_auto] sm:items-center">
                  <div>
                    <p>{unit.slots.join('・')}　{statusLabel[unit.status]}</p>
                    <p className="font-mono text-slate-700">あなた: {unit.response || '（空欄）'}　正解: {unit.answer}</p>
                  </div>
                  <p className="font-semibold tabular-nums">{unit.earnedPoints} / {unit.points}点</p>
                </li>
              ))}
            </ol>
          </section>
        ))}
      </section>
      <div className="flex flex-wrap gap-3 border-t border-slate-300 pt-4 text-sm">
        <Link href={`/mock/${attempt.roundId}`} className="text-blue-800 underline">この回へ戻る</Link>
        <Link href="/mock/results" className="text-blue-800 underline">保存した結果を見る</Link>
      </div>
      {attempt.participation !== 'saved' && attempt.participation !== 'not-consented' && <p role="status" className="border border-amber-500 bg-amber-50 p-3 text-sm">個人採点は端末に保存しました。全体集計は{attempt.participation === 'unavailable' ? '未設定' : attempt.participation === 'duplicate' ? 'この回・版は登録済み' : attempt.participation === 'rate-limited' ? '短時間の登録上限' : '接続障害'}のため登録していません。集計に再参加する場合は、同じ回を採点し直してください。</p>}
    </div>
  );
}

export function MockExamResultsHistory() {
  const [items, setItems] = useState<SavedAttempt[] | null>(null);
  return items === null ? <LocalResultsReader onLoad={setItems} /> : <MockExamResultsListWithItems items={items} />;
}

function MockExamResultsListWithItems({ items }: { items: SavedAttempt[] }) {
  const [message, setMessage] = useState('');
  async function deleteStatistics() {
    if (!window.confirm('このブラウザーの匿名IDにひもづく全模試の集計登録を削除します。端末内の個人成績は残ります。よろしいですか。')) return;
    try {
      const anonymousId = window.localStorage.getItem(ANONYMOUS_ID_KEY);
      if (!anonymousId) { setMessage('この端末に削除対象の匿名IDはありません。'); return; }
      const response = await fetch('/api/mock-exams/participation', { method: 'DELETE', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ anonymousId }) });
      const result = await response.json() as { deleted?: boolean };
      if (!response.ok || !result.deleted) throw new Error('delete_failed');
      window.localStorage.removeItem(ANONYMOUS_ID_KEY);
      setMessage('匿名集計の登録を削除しました。端末内の個人成績は残しています。');
    } catch { setMessage('削除できませんでした。データベースの接続を確認して再度お試しください。'); }
  }
  return (
    <div className="space-y-4">
      {message && <p role="status" className="border border-slate-300 bg-gray-50 p-3 text-sm">{message}</p>}
      {items.length ? <ol className="divide-y divide-slate-300">{items.map((attempt) => <li key={attempt.attemptId} className="flex flex-wrap items-center justify-between gap-3 py-3"><div><p className="font-semibold">第{Number(attempt.roundId.slice(-2))}回　{attempt.total} / {attempt.points}点</p><p className="text-xs text-slate-600">{new Date(attempt.submittedAt).toLocaleString('ja-JP')}・{attempt.participation === 'saved' ? '集計登録済み' : attempt.participation === 'not-consented' ? '集計登録なし' : '集計未登録'}</p></div><Link href={`/mock/${attempt.roundId}/result/${attempt.attemptId}`} className="text-sm text-blue-800 underline">結果を見る</Link></li>)}</ol> : <p className="text-sm">このブラウザーには保存済みの個人成績がありません。</p>}
      <section className="border-t border-slate-300 pt-4"><h2 className="font-bold">匿名集計データの削除</h2><p className="mt-1 text-sm leading-6">この端末で任意参加した集計登録を削除します。端末内に保存した個人成績は削除しません。</p><button type="button" onClick={deleteStatistics} className="retro-btn-classic mt-2">匿名集計の登録を削除</button></section>
    </div>
  );
}
