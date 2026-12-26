import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  "title": "等差・等比数列の和 | passpica",
  "description": "等差・等比数列の和を大学受験向けの図解・演習で学習できます。",
  "alternates": {
    "canonical": "/learn/math/sequence-sum-drill"
  },
  "openGraph": {
    "title": "等差・等比数列の和 | passpica",
    "url": "/learn/math/sequence-sum-drill"
  }
};

export default function Layout({ children }: { children: ReactNode }) { return children; }
