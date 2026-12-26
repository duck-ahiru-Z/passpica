import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  "title": "モル濃度・希釈ビジュアル装置 | passpica",
  "description": "モル濃度・希釈ビジュアル装置を大学受験向けの図解・演習で学習できます。",
  "alternates": {
    "canonical": "/learn/chemistry/concentration-visual"
  },
  "openGraph": {
    "title": "モル濃度・希釈ビジュアル装置 | passpica",
    "url": "/learn/chemistry/concentration-visual"
  }
};

export default function Layout({ children }: { children: ReactNode }) { return children; }
