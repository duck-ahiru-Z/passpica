import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  "title": "内接円・傍接円の半径ドリル | passpica",
  "description": "内接円・傍接円の半径ドリルを大学受験向けの図解・演習で学習できます。",
  "alternates": {
    "canonical": "/learn/math/inscribed-circle-drill"
  },
  "openGraph": {
    "title": "内接円・傍接円の半径ドリル | passpica",
    "url": "/learn/math/inscribed-circle-drill"
  }
};

export default function Layout({ children }: { children: ReactNode }) { return children; }
