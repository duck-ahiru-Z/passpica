import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  "title": "導関数とグラフ・接線の傾きビジュアル装置 | passpica",
  "description": "導関数とグラフ・接線の傾きビジュアル装置を大学受験向けの図解・演習で学習できます。",
  "alternates": {
    "canonical": "/learn/math/derivative-graph"
  },
  "openGraph": {
    "title": "導関数とグラフ・接線の傾きビジュアル装置 | passpica",
    "url": "/learn/math/derivative-graph"
  }
};

export default function Layout({ children }: { children: ReactNode }) { return children; }
