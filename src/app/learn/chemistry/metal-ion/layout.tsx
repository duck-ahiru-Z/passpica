import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  "title": "金属イオンの系統分析・沈殿分離フロー | passpica",
  "description": "金属イオンの系統分析・沈殿分離フローを大学受験向けの図解・演習で学習できます。",
  "alternates": {
    "canonical": "/learn/chemistry/metal-ion"
  },
  "openGraph": {
    "title": "金属イオンの系統分析・沈殿分離フロー | passpica",
    "url": "/learn/chemistry/metal-ion"
  }
};

export default function Layout({ children }: { children: ReactNode }) { return children; }
