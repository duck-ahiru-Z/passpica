import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  "title": "n進法の変換 | passpica",
  "description": "n進法の変換を大学受験向けの図解・演習で学習できます。",
  "alternates": {
    "canonical": "/learn/math/base-n-conversion-drill"
  },
  "openGraph": {
    "title": "n進法の変換 | passpica",
    "url": "/learn/math/base-n-conversion-drill"
  }
};

export default function Layout({ children }: { children: ReactNode }) { return children; }
