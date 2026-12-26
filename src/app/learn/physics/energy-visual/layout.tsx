import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  "title": "力学的エネルギーの変換ビジュアル | passpica",
  "description": "力学的エネルギーの変換ビジュアルを大学受験向けの図解・演習で学習できます。",
  "alternates": {
    "canonical": "/learn/physics/energy-visual"
  },
  "openGraph": {
    "title": "力学的エネルギーの変換ビジュアル | passpica",
    "url": "/learn/physics/energy-visual"
  }
};

export default function Layout({ children }: { children: ReactNode }) { return children; }
