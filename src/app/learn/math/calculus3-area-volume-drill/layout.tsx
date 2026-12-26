import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  "title": "数学III 面積・体積・曲線の長さドリル | passpica",
  "description": "数学III 面積・体積・曲線の長さドリルを大学受験向けの図解・演習で学習できます。",
  "alternates": {
    "canonical": "/learn/math/calculus3-area-volume-drill"
  },
  "openGraph": {
    "title": "数学III 面積・体積・曲線の長さドリル | passpica",
    "url": "/learn/math/calculus3-area-volume-drill"
  }
};

export default function Layout({ children }: { children: ReactNode }) { return children; }
