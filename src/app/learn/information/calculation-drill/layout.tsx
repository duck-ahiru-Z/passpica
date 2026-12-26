import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  "title": "情報I 計算・処理ドリル | passpica",
  "description": "情報I 計算・処理ドリルを大学受験向けの図解・演習で学習できます。",
  "alternates": {
    "canonical": "/learn/information/calculation-drill"
  },
  "openGraph": {
    "title": "情報I 計算・処理ドリル | passpica",
    "url": "/learn/information/calculation-drill"
  }
};

export default function Layout({ children }: { children: ReactNode }) { return children; }
