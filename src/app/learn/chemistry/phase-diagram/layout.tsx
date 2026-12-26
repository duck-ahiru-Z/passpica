import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  "title": "水と二酸化炭素の状態図対比 | passpica",
  "description": "水と二酸化炭素の状態図対比を大学受験向けの図解・演習で学習できます。",
  "alternates": {
    "canonical": "/learn/chemistry/phase-diagram"
  },
  "openGraph": {
    "title": "水と二酸化炭素の状態図対比 | passpica",
    "url": "/learn/chemistry/phase-diagram"
  }
};

export default function Layout({ children }: { children: ReactNode }) { return children; }
