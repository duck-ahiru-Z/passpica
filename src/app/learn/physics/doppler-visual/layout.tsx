import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  "title": "ドップラー効果・音源と観測者 | passpica",
  "description": "ドップラー効果・音源と観測者を大学受験向けの図解・演習で学習できます。",
  "alternates": {
    "canonical": "/learn/physics/doppler-visual"
  },
  "openGraph": {
    "title": "ドップラー効果・音源と観測者 | passpica",
    "url": "/learn/physics/doppler-visual"
  }
};

export default function Layout({ children }: { children: ReactNode }) { return children; }
