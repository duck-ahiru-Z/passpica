import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  "title": "共通テスト擬似言語コードエディタ | passpica",
  "description": "共通テスト擬似言語コードエディタを大学受験向けの図解・演習で学習できます。",
  "alternates": {
    "canonical": "/learn/information/pseudo-lang"
  },
  "openGraph": {
    "title": "共通テスト擬似言語コードエディタ | passpica",
    "url": "/learn/information/pseudo-lang"
  }
};

export default function Layout({ children }: { children: ReactNode }) { return children; }
