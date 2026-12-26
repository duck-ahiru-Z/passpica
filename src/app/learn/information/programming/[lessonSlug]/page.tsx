import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { courseLessons, publishedLessonSlugs } from '@/src/data/information-programming/course';
import { getLessonContent } from '@/src/data/information-programming/lesson-content';
import { getLessonQuestions } from '@/src/data/information-programming/questions';
import { chapterEndLessonIds, chapterQuestions } from '@/src/data/information-programming/chapter-questions';
import { LessonWorkbench } from '../LessonWorkbench';
import { LessonCheck } from '../LessonCheck';
import { AlgorithmComparison, ExtremaComparison, SearchComparison } from '../AlgorithmComparison';

export function generateStaticParams() {
  return [...publishedLessonSlugs].map((lessonSlug) => ({ lessonSlug }));
}

export async function generateMetadata({ params }: { params: Promise<{ lessonSlug: string }> }): Promise<Metadata> {
  const { lessonSlug } = await params;
  const lesson = courseLessons.find((item) => item.slug === lessonSlug && item.status === 'published');
  if (!lesson) notFound();
  const url = `/learn/information/programming/${lesson.slug}`;
  const title = `${lesson.title} | 情報I プログラミング | passpica`;
  return { title, description: lesson.objective, alternates: { canonical: url }, openGraph: { title, url } };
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
    <main className="max-w-6xl mx-auto px-4 py-8 space-y-6 text-slate-800 font-sans">
      <article className="space-y-5">
        <nav aria-label="パンくずリスト" className="text-xs text-slate-600"><Link href="/">トップ</Link> &gt; <Link href="/learn">学習室</Link> &gt; <Link href="/learn/information/programming">情報I プログラミング</Link> &gt; {lesson.id}</nav>
        <header className="border-b border-gray-300 pb-3">
          <p className="text-xs font-semibold text-slate-600">{levelName}・{lesson.id}</p>
          <h1 className="my-2 text-xl font-bold sm:text-2xl">{lesson.title}</h1>
          <p className="text-sm leading-6 text-slate-700">この講の目標：{lesson.objective}。</p>
          <p className="mt-2 text-xs text-slate-600">目安 {lesson.estimatedMinutes} 分</p>
          {prerequisites.length > 0 && <p className="mt-2 text-sm text-slate-700">前提：{prerequisites.map((item) => <span key={item!.id} className="mr-3"><Link className="text-blue-800 underline" href={`/learn/information/programming/${item!.slug}`}>{item!.id} {item!.title}</Link></span>)}</p>}
        </header>
        <div className="space-y-6">
          {content.sections.map((section) => <section key={section.heading} className="space-y-2"><h2 className="text-lg font-bold text-slate-900">{section.heading}</h2>{section.paragraphs.map((paragraph) => <p key={paragraph} className="leading-7 text-slate-800">{paragraph}</p>)}</section>)}
          <LessonWorkbench example={content.example} />
          {lesson.id === 'I23' && <AlgorithmComparison />}
          {lesson.id === 'I05' && <ExtremaComparison />}
          {lesson.id === 'I24' && <SearchComparison />}
          <LessonCheck questions={getLessonQuestions(lesson.id)} />
          {reviewQuestions.length > 0 && <LessonCheck questions={reviewQuestions} heading="章末問題" />}
          <section className="border-t border-slate-300 pt-5">
            <h2 className="font-bold">この講のまとめ</h2>
            <p className="mt-2 leading-7">{lesson.objective}。コードを実行する前に予測し、実行行と変数の値を照らし合わせて確認しましょう。</p>
          </section>
        </div>
        <nav aria-label="講座の移動" className="flex flex-wrap justify-between gap-3">
          {previous ? <Link href={`/learn/information/programming/${previous.slug}`} className="retro-btn-classic">← {previous.id} {previous.title}</Link> : <span />}
          <Link href="/learn/information/programming" className="retro-btn-classic">講座一覧</Link>
          {next ? <Link href={`/learn/information/programming/${next.slug}`} className="retro-btn-classic">{next.id} {next.title} →</Link> : <span />}
        </nav>
      </article>
    </main>
  );
}
