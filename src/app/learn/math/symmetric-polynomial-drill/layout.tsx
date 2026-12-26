import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  "title": "対称式の値ドリル | passpica",
  "description": "対称式の値ドリルを大学受験向けの図解・演習で学習できます。",
  "alternates": {
    "canonical": "/learn/math/symmetric-polynomial-drill"
  },
  "openGraph": {
    "title": "対称式の値ドリル | passpica",
    "url": "/learn/math/symmetric-polynomial-drill"
  }
};

export default function Layout({ children }: { children: ReactNode }) { return children; }
