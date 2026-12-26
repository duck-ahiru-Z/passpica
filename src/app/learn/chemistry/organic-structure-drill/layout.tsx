import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  "title": "化学 有機分子の立体構造・解法選択ドリル | passpica",
  "description": "化学 有機分子の立体構造・解法選択ドリルを大学受験向けの図解・演習で学習できます。",
  "alternates": {
    "canonical": "/learn/chemistry/organic-structure-drill"
  },
  "openGraph": {
    "title": "化学 有機分子の立体構造・解法選択ドリル | passpica",
    "url": "/learn/chemistry/organic-structure-drill"
  }
};

export default function Layout({ children }: { children: ReactNode }) { return children; }
