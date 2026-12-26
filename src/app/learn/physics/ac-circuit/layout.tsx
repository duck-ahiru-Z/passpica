import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  "title": "交流回路とインピーダンス位相ずれシミュレーター | passpica",
  "description": "交流回路とインピーダンス位相ずれシミュレーターを大学受験向けの図解・演習で学習できます。",
  "alternates": {
    "canonical": "/learn/physics/ac-circuit"
  },
  "openGraph": {
    "title": "交流回路とインピーダンス位相ずれシミュレーター | passpica",
    "url": "/learn/physics/ac-circuit"
  }
};

export default function Layout({ children }: { children: ReactNode }) { return children; }
