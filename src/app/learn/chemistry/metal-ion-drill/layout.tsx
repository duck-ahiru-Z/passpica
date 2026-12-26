import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  "title": "化学 金属イオン系統分析ドリル | passpica",
  "description": "化学 金属イオン系統分析ドリルを大学受験向けの図解・演習で学習できます。",
  "alternates": {
    "canonical": "/learn/chemistry/metal-ion-drill"
  },
  "openGraph": {
    "title": "化学 金属イオン系統分析ドリル | passpica",
    "url": "/learn/chemistry/metal-ion-drill"
  }
};

export default function Layout({ children }: { children: ReactNode }) { return children; }
