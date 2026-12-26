import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  "title": "三角関数の合成 | passpica",
  "description": "三角関数の合成を大学受験向けの図解・演習で学習できます。",
  "alternates": {
    "canonical": "/learn/math/trig-synthesis-drill"
  },
  "openGraph": {
    "title": "三角関数の合成 | passpica",
    "url": "/learn/math/trig-synthesis-drill"
  }
};

export default function Layout({ children }: { children: ReactNode }) { return children; }
