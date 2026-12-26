import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  "title": "単位円と複素数平面の回転・極形式ビジュアル装置 | passpica",
  "description": "単位円と複素数平面の回転・極形式ビジュアル装置を大学受験向けの図解・演習で学習できます。",
  "alternates": {
    "canonical": "/learn/math/unit-circle-complex"
  },
  "openGraph": {
    "title": "単位円と複素数平面の回転・極形式ビジュアル装置 | passpica",
    "url": "/learn/math/unit-circle-complex"
  }
};

export default function Layout({ children }: { children: ReactNode }) { return children; }
