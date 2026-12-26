import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  "title": "化学 中和指示薬・色判定ドリル | passpica",
  "description": "化学 中和指示薬・色判定ドリルを大学受験向けの図解・演習で学習できます。",
  "alternates": {
    "canonical": "/learn/chemistry/indicator-drill"
  },
  "openGraph": {
    "title": "化学 中和指示薬・色判定ドリル | passpica",
    "url": "/learn/chemistry/indicator-drill"
  }
};

export default function Layout({ children }: { children: ReactNode }) { return children; }
