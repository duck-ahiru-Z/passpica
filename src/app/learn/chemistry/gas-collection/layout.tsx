import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  "title": "気体の発生装置と捕集法図解 | passpica",
  "description": "気体の発生装置と捕集法図解を大学受験向けの図解・演習で学習できます。",
  "alternates": {
    "canonical": "/learn/chemistry/gas-collection"
  },
  "openGraph": {
    "title": "気体の発生装置と捕集法図解 | passpica",
    "url": "/learn/chemistry/gas-collection"
  }
};

export default function Layout({ children }: { children: ReactNode }) { return children; }
