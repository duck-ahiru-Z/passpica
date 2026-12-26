import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  title: '学習室ポータル | 大学受験の教材・演習 | passpica',
  description: '数学・物理・化学・情報Iのビジュアル教材と無限演習を単元別に探せます。公式共通テスト対策にも役立つ自習用学習室です。',
  openGraph: { title: '学習室ポータル | passpica', url: '/learn' },
};

export default function LearningLayout({ children }: { children: ReactNode }) {
  return children;
}
