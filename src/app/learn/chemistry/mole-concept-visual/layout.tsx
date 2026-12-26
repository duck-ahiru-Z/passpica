import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  "title": "モルの正体：粒子数・質量・組成・気体体積をつなぐ | passpica",
  "description": "モルの正体：粒子数・質量・組成・気体体積をつなぐを大学受験向けの図解・演習で学習できます。",
  "alternates": {
    "canonical": "/learn/chemistry/mole-concept-visual"
  },
  "openGraph": {
    "title": "モルの正体：粒子数・質量・組成・気体体積をつなぐ | passpica",
    "url": "/learn/chemistry/mole-concept-visual"
  }
};

export default function Layout({ children }: { children: ReactNode }) { return children; }
