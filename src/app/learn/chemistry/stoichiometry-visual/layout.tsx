import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  "title": "制限試薬・過剰試薬ビジュアルシミュレーター | passpica",
  "description": "制限試薬・過剰試薬ビジュアルシミュレーターを大学受験向けの図解・演習で学習できます。",
  "alternates": {
    "canonical": "/learn/chemistry/stoichiometry-visual"
  },
  "openGraph": {
    "title": "制限試薬・過剰試薬ビジュアルシミュレーター | passpica",
    "url": "/learn/chemistry/stoichiometry-visual"
  }
};

export default function Layout({ children }: { children: ReactNode }) { return children; }
