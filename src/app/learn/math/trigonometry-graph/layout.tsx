import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  "title": "三角関数の平行移動・拡大縮小シミュレーター | passpica",
  "description": "三角関数の平行移動・拡大縮小シミュレーターを大学受験向けの図解・演習で学習できます。",
  "alternates": {
    "canonical": "/learn/math/trigonometry-graph"
  },
  "openGraph": {
    "title": "三角関数の平行移動・拡大縮小シミュレーター | passpica",
    "url": "/learn/math/trigonometry-graph"
  }
};

export default function Layout({ children }: { children: ReactNode }) { return children; }
