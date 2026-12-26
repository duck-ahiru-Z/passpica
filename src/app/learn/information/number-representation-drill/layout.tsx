import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  "title": "情報I 2進数・2の補数ドリル | passpica",
  "description": "情報I 2進数・2の補数ドリルを大学受験向けの図解・演習で学習できます。",
  "alternates": {
    "canonical": "/learn/information/number-representation-drill"
  },
  "openGraph": {
    "title": "情報I 2進数・2の補数ドリル | passpica",
    "url": "/learn/information/number-representation-drill"
  }
};

export default function Layout({ children }: { children: ReactNode }) { return children; }
