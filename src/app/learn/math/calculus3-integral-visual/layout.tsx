import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  "title": "定積分と面積ビジュアル装置 | passpica",
  "description": "定積分と面積ビジュアル装置を大学受験向けの図解・演習で学習できます。",
  "alternates": {
    "canonical": "/learn/math/calculus3-integral-visual"
  },
  "openGraph": {
    "title": "定積分と面積ビジュアル装置 | passpica",
    "url": "/learn/math/calculus3-integral-visual"
  }
};

export default function Layout({ children }: { children: ReactNode }) { return children; }
