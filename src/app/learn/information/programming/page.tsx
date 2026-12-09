import Link from 'next/link';
import { courseLessons } from '@/src/data/information-programming/course';

const levels = [
  { id: 'B', label: '初級', description: '変数・分岐・繰り返しから、短いプログラムを一行ずつ読めるようにします。' },
  { id: 'I', label: '中級', description: '集計・配列・探索・整列など、頻出する処理を自分で追えるようにします。' },
  { id: 'A', label: '上級', description: '複合条件や初見の処理を、境界と根拠を意識して分析します。' },
] as const;

export default function InformationProgrammingPage() {
  const publishedCount = courseLessons.filter((lesson) => lesson.status === 'published').length;
  return (
    <main className="max-w-6xl mx-auto px-4 py-8 space-y-6 text-slate-800 font-sans">
      <div className="space-y-5">
        <nav aria-label="パンくずリスト" className="text-xs text-slate-600"><Link href="/">トップ</Link> &gt; <Link href="/learn">学習室</Link> &gt; 情報I</nav>
        <header className="border-b border-gray-300 pb-3">
          <p className="text-xs font-semibold text-slate-600">情報I・プログラミング</p>
          <h1 className="text-xl font-bold my-2 sm:text-2xl">共通テスト情報Ⅰのプログラミング講座</h1>
          <p className="max-w-4xl text-sm leading-6 text-slate-700">問題文の条件を読み、プログラムの動きと答えの根拠を確かめます。初級から上級へ、説明と問題を段階的に深めます。</p>
          <p className="mt-2 text-xs text-slate-600">公開中 {publishedCount} / {courseLessons.length} 講</p>
        </header>

        <section aria-labelledby="levels-heading" className="space-y-3">
          <h2 id="levels-heading" className="text-xl font-bold">レベルから選ぶ</h2>
          {levels.map((level) => {
            const lessons = courseLessons.filter((lesson) => lesson.level === level.id && lesson.status === 'published');
            const total = courseLessons.filter((lesson) => lesson.level === level.id).length;
            return (
              <section key={level.id} className="border border-gray-300 bg-gray-50 p-4 sm:p-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-base font-bold text-slate-900">{level.label}編</h3>
                  <span className="text-xs text-slate-600">{lessons.length} / {total} 講</span>
                </div>
                <p className="mt-2 text-sm leading-6 text-slate-700">{level.description}</p>
                {lessons.length ? <ol className="mt-3 grid gap-x-6 gap-y-2 sm:grid-cols-2 lg:grid-cols-3">{lessons.map((lesson) => <li key={lesson.id}><Link href={`/learn/information/programming/${lesson.slug}`} className="text-sm text-blue-800 underline underline-offset-2">{lesson.id}　{lesson.title}</Link></li>)}</ol> : <p className="mt-3 text-sm text-slate-600">教材を準備中です。</p>}
              </section>
            );
          })}
        </section>

        <section className="border-t border-gray-300 pt-4">
          <h2 className="font-bold text-slate-900">総合演習</h2>
          <p className="mt-2 text-sm leading-6 text-slate-700">独自作成の10題で、集計・探索・整列・シミュレーションなどを組み合わせて練習できます。</p>
          <Link href="/learn/information/programming/practice" className="retro-btn-classic mt-3 inline-flex items-center">総合問題を解く →</Link>
        </section>

        <section className="border-t border-gray-300 pt-4">
          <h2 className="font-bold text-slate-900">実験室・演習</h2>
          <p className="mt-2 text-sm leading-6 text-slate-700">既存の擬似言語エディタでは、試作問題・2026年度本試験・追試験をもとにしたコードを実行できます。追試験第3問の193件のうち公式冊子で省略された中間データは、エディタ内で明示した学習用の例データです。</p>
          <Link href="/learn/information/pseudo-lang" className="retro-btn-classic mt-3 inline-flex items-center">擬似言語エディタを開く →</Link>
          <p className="mt-3 text-sm leading-6"><a href="https://www.dnc.ac.jp/kyotsu/kakomondai/r8/r8_tuisaishiken_mondai.html" target="_blank" rel="noreferrer" className="text-blue-800 underline">大学入試センター：令和8年度追・再試験の問題 ↗</a></p>
        </section>
        <section aria-label="公式の参考資料" className="border-t border-slate-300 pt-4 text-sm leading-6 text-slate-700">
          <p>公式資料：<a href="https://www.dnc.ac.jp/kyotsu/faq.html" target="_blank" rel="noreferrer" className="text-blue-800 underline">大学入試センターQ&amp;A</a> ／ <a href="https://www.dnc.ac.jp/albums/abm.php?d=744&amp;f=abm00003141.pdf&amp;n=6-1_%E6%A6%82%E8%A6%81%E3%80%8C%E6%83%85%E5%A0%B1%E3%80%8D.pdf" target="_blank" rel="noreferrer" className="text-blue-800 underline">共通テスト用プログラム表記の例示（PDF）</a></p>
          <p className="mt-2 text-xs text-slate-600">例題・確認問題・解説は独自作成です。エディタで動かすため制御ブロックなどの表示は一部異なります。実際の問題では冊子の指示と添字の起点を優先してください。</p>
        </section>
      </div>
    </main>
  );
}
