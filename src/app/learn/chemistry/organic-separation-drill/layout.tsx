import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  "title": "化学 有機化合物の分離・判断ドリル | passpica",
  "description": "化学 有機化合物の分離・判断ドリルを大学受験向けの図解・演習で学習できます。",
  "alternates": {
    "canonical": "/learn/chemistry/organic-separation-drill"
  },
  "openGraph": {
    "title": "化学 有機化合物の分離・判断ドリル | passpica",
    "url": "/learn/chemistry/organic-separation-drill"
  }
};

export default function Layout({ children }: { children: ReactNode }) { return children; }
