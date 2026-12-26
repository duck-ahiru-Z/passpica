import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  "title": "三角比（単位円）ビジュアル図解装置 | passpica",
  "description": "三角比（単位円）ビジュアル図解装置を大学受験向けの図解・演習で学習できます。",
  "alternates": {
    "canonical": "/learn/math/trigonometry"
  },
  "openGraph": {
    "title": "三角比（単位円）ビジュアル図解装置 | passpica",
    "url": "/learn/math/trigonometry"
  }
};

export default function Layout({ children }: { children: ReactNode }) { return children; }
