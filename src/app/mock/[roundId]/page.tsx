import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getPublicMockRound } from '@/src/lib/mockExams/catalog.server';
import { MockExamStatistics } from '../MockExamClient';

export default async function MockExamRoundPage({ params }: { params: Promise<{ roundId: string }> }) {
  const { roundId } = await params;
  const round = getPublicMockRound(roundId);
  if (!round) notFound();
  const pdfLink = (path: string, label: string) => <a className="text-blue-800 underline underline-offset-2" href={path} target="_blank" rel="noreferrer">{label} ↗</a>;
  return <main className="mx-auto max-w-5xl space-y-6 px-4 py-8 font-sans text-slate-800">
    <nav aria-label="パンくずリスト" className="text-xs text-slate-600"><Link href="/">トップ</Link> &gt; <Link href="/mock">情報Ⅰ 予想模試</Link> &gt; 第{round.round}回</nav>
    <header className="border-b border-gray-300 pb-4"><p className="text-xs font-semibold text-slate-600">共通テスト対策</p><h1 className="my-2 text-2xl font-bold">情報Ⅰ 予想模試 第{round.round}回</h1><p className="text-sm leading-6">問題冊子を開き、時間を計って解いてください。解答入力ページで採点できます（全{round.marks}マーク・100点）。</p></header>
    <section className="space-y-2"><h2 className="font-bold">問題冊子</h2><ul className="list-disc space-y-1 pl-5 text-sm"><li>{pdfLink(round.pdfs.exam, '問題冊子を開く')}</li><li>{pdfLink(round.pdfs.marks, 'マークシートを開く')}</li></ul><p className="text-xs text-slate-600">PDFは別タブで開きます。採点前に解答を確認したい場合はこちらからどうぞ。</p></section>
    <section className="border-y border-gray-300 py-4"><h2 className="font-bold">解答・解説</h2><p className="mt-1 text-sm">{pdfLink(round.pdfs.answers, '解答・解説を開く')}</p></section>
    <div><Link href={`/mock/${round.id}/answer`} className="retro-btn-classic inline-flex">解答を入力して採点 →</Link></div>
    <section className="border-t border-gray-300 pt-4"><h2 className="font-bold">模試の利用状況</h2><p className="mt-1 text-xs text-slate-600">採点件数と10件以上の場合の中央値だけを公開します。個人別得点、平均点、得点分布は公開しません。</p><MockExamStatistics roundId={round.id} version={round.version} /></section>
  </main>;
}
