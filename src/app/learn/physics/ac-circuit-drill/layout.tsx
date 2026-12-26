import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  "title": "物理 交流回路・計算ドリル | passpica",
  "description": "物理 交流回路・計算ドリルを大学受験向けの図解・演習で学習できます。",
  "alternates": {
    "canonical": "/learn/physics/ac-circuit-drill"
  },
  "openGraph": {
    "title": "物理 交流回路・計算ドリル | passpica",
    "url": "/learn/physics/ac-circuit-drill"
  }
};

export default function Layout({ children }: { children: ReactNode }) { return children; }
