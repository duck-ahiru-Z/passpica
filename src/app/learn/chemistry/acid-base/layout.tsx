import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  "title": "酸塩基指示薬・pH色変化シミュレーター | passpica",
  "description": "酸塩基指示薬・pH色変化シミュレーターを大学受験向けの図解・演習で学習できます。",
  "alternates": {
    "canonical": "/learn/chemistry/acid-base"
  },
  "openGraph": {
    "title": "酸塩基指示薬・pH色変化シミュレーター | passpica",
    "url": "/learn/chemistry/acid-base"
  }
};

export default function Layout({ children }: { children: ReactNode }) { return children; }
