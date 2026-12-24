"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import archive from "@/src/lib/commonTestArchive.json";
import pretests from "@/src/lib/commonTestPretests.json";

const categories = ["すべて", "国語", "地理歴史・公民", "数学", "理科", "外国語", "情報", "その他"] as const;
type ArchiveGroup = {
  year: number; kind: string; period?: string; questionPage: string; answerPage: string;
  entries: { name: string; question: string; answer: string | null; corrections: string[];
    audio: { label: string; url: string }[]; resources?: { label: string; url: string }[] }[];
};
function category(name: string): (typeof categories)[number] {
  if (name.includes("情報") || name.includes("簿記")) return "情報";
  if (name.includes("数学")) return "数学";
  if (/物理|化学|生物|地学/.test(name)) return "理科";
  if (/地理|歴史|世界史|日本史|倫理|公民|公共|政治|経済|現代社会/.test(name)) return "地理歴史・公民";
  if (/英語|ドイツ語|フランス語|中国語|韓国語/.test(name)) return "外国語";
  if (name === "国語") return "国語";
  return "その他";
}

export default function CommonTestPage() {
  const [year, setYear] = useState("すべて");
  const [kind, setKind] = useState("すべて");
  const [subject, setSubject] = useState<string>("すべて");
  const [query, setQuery] = useState("");
  const rows = useMemo(() => ([...archive, ...pretests] as ArchiveGroup[]).flatMap(group => group.entries.map(entry => ({
    ...entry, year: group.year, kind: group.kind, questionPage: group.questionPage, answerPage: group.answerPage,
    period: group.period,
  }))).filter(row =>
    (year === "すべて" || row.year === Number(year)) &&
    (kind === "すべて" || row.kind === kind) &&
    (subject === "すべて" || category(row.name) === subject) &&
    row.name.toLowerCase().includes(query.trim().toLowerCase())
  ), [year, kind, subject, query]);
  const external = "text-blue-700 underline underline-offset-2 hover:text-blue-900";
  return <div className="mx-auto max-w-6xl space-y-5 px-4 py-8 text-sm text-slate-800">
    <div className="space-y-2">
      <p className="text-xs text-slate-500"><Link href="/learn" className={external}>学習室</Link> / 共通テスト</p>
      <h1 className="text-2xl font-bold">大学入学共通テスト 過去問題リンク集</h1>
      <p className="leading-relaxed text-slate-600">大学入試センターが公開する問題・正解を年度、試験区分、教科から探せます。リンク先は公式サイトのPDF・音声または掲載ページです。</p>
      <a className={external} href="https://www.dnc.ac.jp/kyotsu/kakomondai/" target="_blank" rel="noopener noreferrer">大学入試センターの過去問題一覧 ↗</a>
    </div>
    <section className="retro-box space-y-4">
      <h2 className="font-bold">問題を探す</h2>
      <div className="grid gap-3 sm:grid-cols-3">
        <label className="space-y-1"><span className="block font-semibold">年度</span><select className="w-full border bg-white p-2" value={year} onChange={e => setYear(e.target.value)}>
          <option>すべて</option>{[2026, 2025, 2024, 2018, 2017].map(y => <option key={y} value={y}>{y >= 2019 ? `令和${y - 2018}` : `平成${y - 1988}`}年度（{y}）</option>)}
        </select></label>
        <label className="space-y-1"><span className="block font-semibold">試験区分</span><select className="w-full border bg-white p-2" value={kind} onChange={e => setKind(e.target.value)}>
          {["すべて", "本試験", "追・再試験", "試作問題", "試行調査", "参考問題", "モデル問題"].map(k => <option key={k}>{k}</option>)}
        </select></label>
        <label className="space-y-1"><span className="block font-semibold">科目名で検索</span><input className="w-full border bg-white p-2" value={query} onChange={e => setQuery(e.target.value)} placeholder="例　数学、物理、情報" /></label>
      </div>
      <div className="flex flex-wrap gap-2" aria-label="教科で絞り込む">
        {categories.map(c => <button type="button" key={c} aria-pressed={subject === c} onClick={() => setSubject(c)} className={`border px-3 py-1.5 ${subject === c ? "border-blue-700 bg-blue-100 font-bold text-blue-900" : "border-slate-300 bg-white"}`}>{c}</button>)}
      </div>
      <div className="flex items-center justify-between gap-3"><p aria-live="polite" className="text-slate-600">{rows.length} 件</p><button type="button" className="retro-btn-classic" onClick={() => { setYear("すべて"); setKind("すべて"); setSubject("すべて"); setQuery(""); }}>条件を解除</button></div>
    </section>
    <section className="space-y-3" aria-label="検索結果">
      {rows.length === 0 && <p className="retro-box">該当する問題がありません。条件を変更してください。</p>}
      {rows.map(row => <article key={row.question} className="retro-box flex flex-wrap items-center justify-between gap-3">
        <div><p className="text-xs text-slate-500">{row.period || `令和${row.year - 2018}年度`} · {row.kind} · {category(row.name)}</p><h2 className="mt-1 font-bold">{row.name}</h2></div>
        <div className="flex flex-wrap items-center gap-3">
          <a className="retro-btn-classic font-bold" href={row.question} target="_blank" rel="noopener noreferrer">問題 PDF ↗</a>
          {row.answer && <a className={external} href={row.answer} target="_blank" rel="noopener noreferrer">正解 ↗</a>}
          {row.audio.map(a => <a key={a.url} className={external} href={a.url} target="_blank" rel="noopener noreferrer">{a.label} ↗</a>)}
          {row.corrections.map((url, i) => <a key={url} className={external} href={url} target="_blank" rel="noopener noreferrer">訂正 {i + 1} ↗</a>)}
          {row.resources?.map(r => <a key={r.url} className={external} href={r.url} target="_blank" rel="noopener noreferrer">{r.label} ↗</a>)}
          <a className={external} href={row.questionPage} target="_blank" rel="noopener noreferrer">掲載ページ ↗</a>
        </div>
      </article>)}
    </section>
    <section className="retro-box space-y-2"><h2 className="font-bold">参考資料</h2>
      <p className="text-slate-600">試行調査・試作問題は共通テスト導入や新課程の検討資料です。実施年度の本試験とは形式が異なる場合があります。</p>
      <a className={external} href="https://www.dnc.ac.jp/kyotsu/daigakunyugakukibousyagakuryokuhyoka/model.html" target="_blank" rel="noopener noreferrer">モデル問題例・モニター調査結果 ↗</a>
      <p><a className={external} href="https://www.dnc.ac.jp/kyotsu/daigakunyugakukibousyagakuryokuhyoka/pre-test/pre-test_h29.html" target="_blank" rel="noopener noreferrer">平成29年度試行調査の結果報告 ↗</a></p>
      <p><a className={external} href="https://www.dnc.ac.jp/kyotsu/daigakunyugakukibousyagakuryokuhyoka/pre-test/pre-test_h30.html" target="_blank" rel="noopener noreferrer">平成30年度試行調査の結果報告 ↗</a></p>
    </section>
    <p className="text-xs leading-relaxed text-slate-600">出典　独立行政法人大学入試センター。科目によっては正解が合冊です。訂正・追加情報は公式掲載ページも確認してください。</p>
  </div>;
}
