import Link from 'next/link';
import { notFound } from 'next/navigation';
import { courseLessons, publishedLessonSlugs } from '@/src/data/information-programming/course';
import { getLessonContent } from '@/src/data/information-programming/lesson-content';
import { getLessonQuestions } from '@/src/data/information-programming/questions';
import { chapterEndLessonIds, chapterQuestions } from '@/src/data/information-programming/chapter-questions';
import { LessonWorkbench } from '../LessonWorkbench';
import { LessonCheck } from '../LessonCheck';

export function generateStaticParams() {
  return [...publishedLessonSlugs].map((lessonSlug) => ({ lessonSlug }));
}

export default async function ProgrammingLessonPage({ params }: { params: Promise<{ lessonSlug: string }> }) {
  const { lessonSlug } = await params;
  if (!publishedLessonSlugs.has(lessonSlug)) notFound();
  const lesson = courseLessons.find((item) => item.slug === lessonSlug);
  if (!lesson) notFound();
  const content = getLessonContent(lesson.id);
  if (!content) notFound();
  const prerequisites = lesson.prerequisiteIds.map((id) => courseLessons.find((item) => item.id === id)).filter((item) => item?.status === 'published');
  const reviewQuestions = chapterEndLessonIds[lesson.chapterId] === lesson.id ? chapterQuestions[lesson.chapterId] ?? [] : [];
  const siblings = courseLessons.filter((item) => item.level === lesson.level && item.status === 'published');
  const position = siblings.findIndex((item) => item.id === lesson.id);
  const previous = siblings[position - 1];
  const next = siblings[position + 1];
  const levelName = lesson.level === 'B' ? '初級' : lesson.level === 'I' ? '中級' : '上級';

  return (
    <main className="min-h-screen bg-[#f4f7fb] px-4 py-8 text-slate-800 sm:px-8">
      <article className="mx-auto max-w-4xl space-y-6">
        <nav aria-label="パンくずリスト" className="flex flex-wrap gap-2 text-sm text-blue-800"><Link href="/learn">学習室</Link><span aria-hidden="true">/</span><Link href="/learn/information/programming">情報I プログラミング</Link><span aria-hidden="true">/</span><span className="text-slate-700">{lesson.id}</span></nav>
        <header className="border-b-2 border-blue-800 bg-white px-5 py-6 sm:px-7">
          <p className="text-sm font-bold text-blue-800">{levelName}・{lesson.id}</p>
          <h1 className="mt-2 text-2xl font-black sm:text-3xl">{lesson.title}</h1>
          <p className="mt-3 leading-7 text-slate-700">この講の目標：{lesson.objective}。</p>
          <p className="mt-2 text-sm text-slate-600">目安 {lesson.estimatedMinutes} 分</p>
          {prerequisites.length > 0 && <p className="mt-2 text-sm text-slate-700">前提：{prerequisites.map((item) => <span key={item!.id} className="mr-3"><Link className="text-blue-800 underline" href={`/learn/information/programming/${item!.slug}`}>{item!.id} {item!.title}</Link></span>)}</p>}
        </header>
        <div className="space-y-5 bg-white p-5 sm:p-7">
          {content.sections.map((section) => <section key={section.heading} className="space-y-2"><h2 className="text-lg font-bold text-slate-900">{section.heading}</h2>{section.paragraphs.map((paragraph) => <p key={paragraph} className="leading-7 text-slate-800">{paragraph}</p>)}</section>)}
          <LessonWorkbench example={content.example} />
          <LessonCheck questions={getLessonQuestions(lesson.id)} />
          {reviewQuestions.length > 0 && <LessonCheck questions={reviewQuestions} heading="章末問題" />}
          <section className="border-t border-slate-300 pt-5">
            <h2 className="font-bold">この講のまとめ</h2>
            <p className="mt-2 leading-7">{lesson.objective}。コードを実行する前に予測し、実行行と変数の値を照らし合わせて確認しましょう。</p>
          </section>
        </div>
        <nav aria-label="講座の移動" className="flex flex-wrap justify-between gap-3">
          {previous ? <Link href={`/learn/information/programming/${previous.slug}`} className="min-h-11 rounded border border-slate-400 bg-white px-4 py-2 font-semibold text-blue-800 underline">← {previous.id} {previous.title}</Link> : <span />}
          <Link href="/learn/information/programming" className="min-h-11 rounded border border-slate-400 bg-white px-4 py-2 font-semibold text-blue-800 underline">講座一覧</Link>
          {next ? <Link href={`/learn/information/programming/${next.slug}`} className="min-h-11 rounded border border-slate-400 bg-white px-4 py-2 font-semibold text-blue-800 underline">{next.id} {next.title} →</Link> : <span />}
        </nav>
      </article>
    </main>
  );
}
