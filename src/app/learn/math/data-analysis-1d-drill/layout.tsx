import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  "title": "データの分析（1変量） | passpica",
  "description": "データの分析（1変量）を大学受験向けの図解・演習で学習できます。",
  "alternates": {
    "canonical": "/learn/math/data-analysis-1d-drill"
  },
  "openGraph": {
    "title": "データの分析（1変量） | passpica",
    "url": "/learn/math/data-analysis-1d-drill"
  }
};

export default function Layout({ children }: { children: ReactNode }) { return children; }
