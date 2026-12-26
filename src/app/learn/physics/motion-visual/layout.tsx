import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  "title": "等加速度運動ビジュアル装置 | passpica",
  "description": "等加速度運動ビジュアル装置を大学受験向けの図解・演習で学習できます。",
  "alternates": {
    "canonical": "/learn/physics/motion-visual"
  },
  "openGraph": {
    "title": "等加速度運動ビジュアル装置 | passpica",
    "url": "/learn/physics/motion-visual"
  }
};

export default function Layout({ children }: { children: ReactNode }) { return children; }
