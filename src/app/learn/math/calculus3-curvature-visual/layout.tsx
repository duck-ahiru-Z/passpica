import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  "title": "凹凸・極値・変曲点ビジュアル装置 | passpica",
  "description": "凹凸・極値・変曲点ビジュアル装置を大学受験向けの図解・演習で学習できます。",
  "alternates": {
    "canonical": "/learn/math/calculus3-curvature-visual"
  },
  "openGraph": {
    "title": "凹凸・極値・変曲点ビジュアル装置 | passpica",
    "url": "/learn/math/calculus3-curvature-visual"
  }
};

export default function Layout({ children }: { children: ReactNode }) { return children; }
