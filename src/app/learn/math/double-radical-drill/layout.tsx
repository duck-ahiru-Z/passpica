import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  "title": "二重根号の外し方ドリル | passpica",
  "description": "二重根号の外し方ドリルを大学受験向けの図解・演習で学習できます。",
  "alternates": {
    "canonical": "/learn/math/double-radical-drill"
  },
  "openGraph": {
    "title": "二重根号の外し方ドリル | passpica",
    "url": "/learn/math/double-radical-drill"
  }
};

export default function Layout({ children }: { children: ReactNode }) { return children; }
