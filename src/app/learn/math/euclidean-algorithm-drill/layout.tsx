import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  "title": "ユークリッドの互除法 | passpica",
  "description": "ユークリッドの互除法を大学受験向けの図解・演習で学習できます。",
  "alternates": {
    "canonical": "/learn/math/euclidean-algorithm-drill"
  },
  "openGraph": {
    "title": "ユークリッドの互除法 | passpica",
    "url": "/learn/math/euclidean-algorithm-drill"
  }
};

export default function Layout({ children }: { children: ReactNode }) { return children; }
