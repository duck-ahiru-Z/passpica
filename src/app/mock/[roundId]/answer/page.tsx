import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getPublicMockRound } from '@/src/lib/mockExams/catalog.server';
import { MockExamAnswerSheet } from '../../MockExamClient';

export default async function MockExamAnswerPage({ params }: { params: Promise<{ roundId: string }> }) {
  const { roundId } = await params;
  const round = getPublicMockRound(roundId);
  if (!round) notFound();
  return <main className="mx-auto max-w-5xl space-y-5 px-4 py-8 font-sans text-slate-800"><nav aria-label="パンくずリスト" className="text-xs text-slate-600"><Link href="/mock">情報Ⅰ 予想模試</Link> &gt; <Link href={`/mock/${round.id}`}>第{round.round}回</Link> &gt; 解答入力</nav><header className="border-b border-gray-300 pb-3"><h1 className="text-2xl font-bold">第{round.round}回　解答入力</h1><p className="mt-2 text-sm leading-6">マークシートの解答を入力します。複数マークの設問は、すべて正しい場合に配点されます。採点結果はこのブラウザーに保存されます。</p></header><MockExamAnswerSheet round={round} /></main>;
}
