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
    <main className="min-h-screen bg-[#f4f7fb] px-4 py-8 text-slate-800 sm:px-8">
      <div className="mx-auto max-w-4xl space-y-6">
        <Link href="/learn" className="text-sm font-semibold text-blue-700 underline">← 学習室ポータルへ</Link>
        <header className="border-b-2 border-blue-800 bg-white px-5 py-6 sm:px-7">
          <p className="text-sm font-bold text-blue-800">情報I・プログラミング</p>
          <h1 className="mt-2 text-2xl font-black sm:text-3xl">共通テスト情報Ⅰのプログラミング講座</h1>
          <p className="mt-3 max-w-3xl leading-7 text-slate-700">問題文の条件を読み、プログラムの動きを追い、答えの根拠を説明する練習をします。初級から上級まで、説明の量と問題の複雑さを段階的に変えています。</p>
          <p className="mt-3 text-sm text-slate-600">教材の公開状況：{publishedCount} / {courseLessons.length} 講を内容確認済みとして公開中</p>
        </header>

        <section aria-labelledby="levels-heading" className="space-y-3">
          <h2 id="levels-heading" className="text-xl font-bold">レベルから選ぶ</h2>
          {levels.map((level) => {
            const lessons = courseLessons.filter((lesson) => lesson.level === level.id && lesson.status === 'published');
            const total = courseLessons.filter((lesson) => lesson.level === level.id).length;
            return (
              <section key={level.id} className="border border-slate-300 bg-white p-4 sm:p-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-lg font-bold text-slate-900">{level.label} <span className="text-sm font-medium text-slate-600">{level.id === 'B' ? 'B' : level.id === 'I' ? 'I' : 'A'}編</span></h3>
                  <span className="text-sm text-slate-600">公開中 {lessons.length} / {total} 講</span>
                </div>
                <p className="mt-2 text-sm leading-6 text-slate-700">{level.description}</p>
                {lessons.length ? <ol className="mt-3 flex flex-wrap gap-x-5 gap-y-2">{lessons.map((lesson) => <li key={lesson.id}><Link href={`/learn/information/programming/${lesson.slug}`} className="font-semibold text-blue-800 underline underline-offset-2">{lesson.id} {lesson.title}</Link></li>)}</ol> : <p className="mt-3 text-sm text-slate-600">教材を準備中です。</p>}
              </section>
            );
          })}
        </section>

        <section className="border border-slate-300 bg-white p-4 sm:p-5">
          <h2 className="font-bold text-slate-900">実験室・演習</h2>
          <p className="mt-2 text-sm leading-6 text-slate-700">既存の擬似言語エディタでは、試作問題・2026年度本試験・追試験をもとにしたコードを実行できます。追試験第3問の193件のうち公式冊子で省略された中間データは、エディタ内で明示した学習用の例データです。</p>
          <Link href="/learn/information/pseudo-lang" className="mt-3 inline-flex min-h-11 items-center rounded border border-blue-800 px-4 py-2 font-bold text-blue-800 hover:bg-blue-50">擬似言語エディタを開く →</Link>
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
