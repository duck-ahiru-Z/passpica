import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  "title": "三角関数グラフ・解法選択 | passpica",
  "description": "三角関数グラフ・解法選択を大学受験向けの図解・演習で学習できます。",
  "alternates": {
    "canonical": "/learn/math/trigonometry-graph-drill"
  },
  "openGraph": {
    "title": "三角関数グラフ・解法選択 | passpica",
    "url": "/learn/math/trigonometry-graph-drill"
  }
};

export default function Layout({ children }: { children: ReactNode }) { return children; }
