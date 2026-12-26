import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  "title": "物理 定常波・固有振動ドリル | passpica",
  "description": "物理 定常波・固有振動ドリルを大学受験向けの図解・演習で学習できます。",
  "alternates": {
    "canonical": "/learn/physics/standing-wave-drill"
  },
  "openGraph": {
    "title": "物理 定常波・固有振動ドリル | passpica",
    "url": "/learn/physics/standing-wave-drill"
  }
};

export default function Layout({ children }: { children: ReactNode }) { return children; }
