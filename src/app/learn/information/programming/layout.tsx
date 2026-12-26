import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  "title": "共通テスト情報Ⅰ プログラミング講座 | passpica",
  "description": "共通テスト情報Ⅰ プログラミング講座を大学受験向けの図解・演習で学習できます。",
  "alternates": {
    "canonical": "/learn/information/programming"
  },
  "openGraph": {
    "title": "共通テスト情報Ⅰ プログラミング講座 | passpica",
    "url": "/learn/information/programming"
  }
};

export default function Layout({ children }: { children: ReactNode }) { return children; }
