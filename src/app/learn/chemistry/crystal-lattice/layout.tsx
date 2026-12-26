import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  "title": "固体の結晶格子モデルと計算法 | passpica",
  "description": "固体の結晶格子モデルと計算法を大学受験向けの図解・演習で学習できます。",
  "alternates": {
    "canonical": "/learn/chemistry/crystal-lattice"
  },
  "openGraph": {
    "title": "固体の結晶格子モデルと計算法 | passpica",
    "url": "/learn/chemistry/crystal-lattice"
  }
};

export default function Layout({ children }: { children: ReactNode }) { return children; }
