import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  "title": "回転体の体積・断面円板ビジュアル | passpica",
  "description": "回転体の体積・断面円板ビジュアルを大学受験向けの図解・演習で学習できます。",
  "alternates": {
    "canonical": "/learn/math/calculus3-volume-visual"
  },
  "openGraph": {
    "title": "回転体の体積・断面円板ビジュアル | passpica",
    "url": "/learn/math/calculus3-volume-visual"
  }
};

export default function Layout({ children }: { children: ReactNode }) { return children; }
