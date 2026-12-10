import Link from 'next/link';
import { MockExamResultsHistory } from '../MockExamClient';

export default function MockExamResultsPage() {
  return <main className="mx-auto max-w-5xl space-y-5 px-4 py-8 font-sans text-slate-800"><nav aria-label="パンくずリスト" className="text-xs text-slate-600"><Link href="/mock">情報Ⅰ 予想模試</Link> &gt; 成績</nav><h1 className="border-b border-gray-300 pb-3 text-2xl font-bold">保存した成績</h1><MockExamResultsHistory /></main>;
}
