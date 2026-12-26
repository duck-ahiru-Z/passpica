import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  "title": "点と直線の距離 | passpica",
  "description": "点と直線の距離を大学受験向けの図解・演習で学習できます。",
  "alternates": {
    "canonical": "/learn/math/point-line-distance-drill"
  },
  "openGraph": {
    "title": "点と直線の距離 | passpica",
    "url": "/learn/math/point-line-distance-drill"
  }
};

export default function Layout({ children }: { children: ReactNode }) { return children; }
