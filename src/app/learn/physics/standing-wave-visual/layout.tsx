import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  "title": "定常波・弦と気柱の固有振動 | passpica",
  "description": "定常波・弦と気柱の固有振動を大学受験向けの図解・演習で学習できます。",
  "alternates": {
    "canonical": "/learn/physics/standing-wave-visual"
  },
  "openGraph": {
    "title": "定常波・弦と気柱の固有振動 | passpica",
    "url": "/learn/physics/standing-wave-visual"
  }
};

export default function Layout({ children }: { children: ReactNode }) { return children; }
