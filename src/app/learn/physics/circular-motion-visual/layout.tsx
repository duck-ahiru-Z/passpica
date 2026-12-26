import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  "title": "等速円運動と向心力のビジュアル | passpica",
  "description": "等速円運動と向心力のビジュアルを大学受験向けの図解・演習で学習できます。",
  "alternates": {
    "canonical": "/learn/physics/circular-motion-visual"
  },
  "openGraph": {
    "title": "等速円運動と向心力のビジュアル | passpica",
    "url": "/learn/physics/circular-motion-visual"
  }
};

export default function Layout({ children }: { children: ReactNode }) { return children; }
