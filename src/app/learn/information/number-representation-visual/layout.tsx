import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  "title": "2進数と2の補数ビジュアル | passpica",
  "description": "2進数と2の補数ビジュアルを大学受験向けの図解・演習で学習できます。",
  "alternates": {
    "canonical": "/learn/information/number-representation-visual"
  },
  "openGraph": {
    "title": "2進数と2の補数ビジュアル | passpica",
    "url": "/learn/information/number-representation-visual"
  }
};

export default function Layout({ children }: { children: ReactNode }) { return children; }
