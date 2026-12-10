import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getPublicMockRound } from '@/src/lib/mockExams/catalog.server';
import { MockExamResult } from '../../../MockExamClient';

export default async function MockExamResultPage({ params }: { params: Promise<{ roundId: string; attemptId: string }> }) {
  const { roundId, attemptId } = await params;
  const round = getPublicMockRound(roundId);
  if (!round) notFound();
  return <main className="mx-auto max-w-5xl space-y-5 px-4 py-8 font-sans text-slate-800"><nav aria-label="パンくずリスト" className="text-xs text-slate-600"><Link href="/mock">情報Ⅰ 予想模試</Link> &gt; <Link href={`/mock/${round.id}`}>第{round.round}回</Link> &gt; 採点結果</nav><h1 className="border-b border-gray-300 pb-3 text-2xl font-bold">第{round.round}回　採点結果</h1><MockExamResult attemptId={attemptId} roundId={round.id} /></main>;
}
