import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  "title": "ばね振り子の単振動ビジュアル | passpica",
  "description": "ばね振り子の単振動ビジュアルを大学受験向けの図解・演習で学習できます。",
  "alternates": {
    "canonical": "/learn/physics/simple-harmonic-visual"
  },
  "openGraph": {
    "title": "ばね振り子の単振動ビジュアル | passpica",
    "url": "/learn/physics/simple-harmonic-visual"
  }
};

export default function Layout({ children }: { children: ReactNode }) { return children; }
