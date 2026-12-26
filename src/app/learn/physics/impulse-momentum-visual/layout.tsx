import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  "title": "力積と運動量変化のビジュアル | passpica",
  "description": "力積と運動量変化のビジュアルを大学受験向けの図解・演習で学習できます。",
  "alternates": {
    "canonical": "/learn/physics/impulse-momentum-visual"
  },
  "openGraph": {
    "title": "力積と運動量変化のビジュアル | passpica",
    "url": "/learn/physics/impulse-momentum-visual"
  }
};

export default function Layout({ children }: { children: ReactNode }) { return children; }
