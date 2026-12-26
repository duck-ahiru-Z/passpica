import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  "title": "導関数と接線・増減ビジュアル装置 | passpica",
  "description": "導関数と接線・増減ビジュアル装置を大学受験向けの図解・演習で学習できます。",
  "alternates": {
    "canonical": "/learn/math/calculus3-derivative-visual"
  },
  "openGraph": {
    "title": "導関数と接線・増減ビジュアル装置 | passpica",
    "url": "/learn/math/calculus3-derivative-visual"
  }
};

export default function Layout({ children }: { children: ReactNode }) { return children; }
