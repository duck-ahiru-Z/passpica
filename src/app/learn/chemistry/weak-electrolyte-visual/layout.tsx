import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  "title": "弱酸・弱塩基の電離平衡ビジュアル | passpica",
  "description": "弱酸・弱塩基の電離平衡ビジュアルを大学受験向けの図解・演習で学習できます。",
  "alternates": {
    "canonical": "/learn/chemistry/weak-electrolyte-visual"
  },
  "openGraph": {
    "title": "弱酸・弱塩基の電離平衡ビジュアル | passpica",
    "url": "/learn/chemistry/weak-electrolyte-visual"
  }
};

export default function Layout({ children }: { children: ReactNode }) { return children; }
