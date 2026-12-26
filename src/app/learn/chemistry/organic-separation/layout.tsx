import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  "title": "有機化合物の系統分離シミュレーター | passpica",
  "description": "有機化合物の系統分離シミュレーターを大学受験向けの図解・演習で学習できます。",
  "alternates": {
    "canonical": "/learn/chemistry/organic-separation"
  },
  "openGraph": {
    "title": "有機化合物の系統分離シミュレーター | passpica",
    "url": "/learn/chemistry/organic-separation"
  }
};

export default function Layout({ children }: { children: ReactNode }) { return children; }
