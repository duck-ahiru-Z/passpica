import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  "title": "炎色反応ビジュアルシミュレーター | passpica",
  "description": "炎色反応ビジュアルシミュレーターを大学受験向けの図解・演習で学習できます。",
  "alternates": {
    "canonical": "/learn/chemistry/flame-reaction"
  },
  "openGraph": {
    "title": "炎色反応ビジュアルシミュレーター | passpica",
    "url": "/learn/chemistry/flame-reaction"
  }
};

export default function Layout({ children }: { children: ReactNode }) { return children; }
