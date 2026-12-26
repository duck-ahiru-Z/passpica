import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  "title": "楕円・双曲線・放物線ビジュアル | passpica",
  "description": "楕円・双曲線・放物線ビジュアルを大学受験向けの図解・演習で学習できます。",
  "alternates": {
    "canonical": "/learn/math/conic-sections-visual"
  },
  "openGraph": {
    "title": "楕円・双曲線・放物線ビジュアル | passpica",
    "url": "/learn/math/conic-sections-visual"
  }
};

export default function Layout({ children }: { children: ReactNode }) { return children; }
