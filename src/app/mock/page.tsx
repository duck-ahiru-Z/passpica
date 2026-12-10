import Link from 'next/link';
import { listMockRounds } from '@/src/lib/mockExams/catalog.server';
import { MockExamResultsHistory } from './MockExamClient';
import { MockFeedbackForm } from './MockFeedbackForm';

export const metadata = { title: '情報Ⅰ 予想模試 | passpica' };

export default function MockExamsPage() {
  const rounds = listMockRounds();
  return <main className="mx-auto max-w-5xl space-y-6 px-4 py-8 font-sans text-slate-800">
    <nav aria-label="パンくずリスト" className="text-xs text-slate-600"><Link href="/">トップ</Link> &gt; 情報Ⅰ 予想模試</nav>
    <header className="border-b border-gray-300 pb-4"><p className="text-xs font-semibold text-slate-600">共通テスト対策</p><h1 className="my-2 text-2xl font-bold">情報Ⅰ 予想模試</h1><p className="max-w-3xl text-sm leading-6">問題冊子を使って時間を計り、解答を入力して採点できます。第1回を公開中です。第2回以降は準備ができ次第公開します。</p></header>
    <section aria-labelledby="rounds-heading" className="space-y-3"><h2 id="rounds-heading" className="text-lg font-bold">模試一覧</h2><ol className="divide-y divide-gray-300 border-y border-gray-300">{rounds.map((round) => <li key={round.id} className="flex flex-wrap items-center justify-between gap-3 py-3"><div><h3 className="font-semibold">第{round.round}回</h3><p className="mt-1 text-xs text-slate-600">{round.published ? `全${round.marks}マーク・100点` : '準備中'}</p></div>{round.published ? <Link href={`/mock/${round.id}`} className="text-sm text-blue-800 underline underline-offset-2">問題・解答を見る →</Link> : <span aria-label={`第${round.round}回は準備中`} className="text-sm text-slate-500">準備中</span>}</li>)}</ol></section>
    <section aria-labelledby="print-guide-heading" className="border-t border-gray-300 pt-4">
      <h2 id="print-guide-heading" className="font-bold">紙に印刷して解くのもおすすめ</h2>
      <p className="mt-1 text-sm leading-6 text-slate-700">問題に書き込みながら時間を計ると、本番に近い練習ができます。USBメモリーなら白黒A4が1枚10円前後のコンビニもあります。</p>
      <Link href="/mock/print-guide" className="mt-2 inline-block text-sm text-blue-800 underline underline-offset-2">USB・スマホからの印刷方法を見る →</Link>
    </section>
    <section aria-labelledby="private-feedback-link" className="border-t border-gray-300 pt-4">
      <h2 id="private-feedback-link" className="font-bold">模試の感想を送る</h2>
      <p className="mt-1 text-sm leading-6">感想は運営者だけが確認し、サイト上には公開しません。</p>
      <Link href="#mock-feedback-heading" className="mt-2 inline-block text-sm text-blue-800 underline underline-offset-2">感想フォームへ →</Link>
    </section>
    <section className="border-t border-gray-300 pt-4"><h2 className="font-bold">この端末の成績</h2><p className="mt-1 text-sm text-slate-700">個人成績はこのブラウザーに保存されます。</p><MockExamResultsHistory /></section>
    <MockFeedbackForm />
    <p className="border-t border-gray-300 pt-4 text-xs leading-5 text-slate-600">本機能は大学入試センターが公開する過去問題等をもとにした予想模試です。公式問題ではありません。</p>
  </main>;
}
