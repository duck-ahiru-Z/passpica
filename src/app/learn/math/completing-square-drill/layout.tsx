import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  "title": "平方完成の特訓ドリル | passpica",
  "description": "平方完成の特訓ドリルを大学受験向けの図解・演習で学習できます。",
  "alternates": {
    "canonical": "/learn/math/completing-square-drill"
  },
  "openGraph": {
    "title": "平方完成の特訓ドリル | passpica",
    "url": "/learn/math/completing-square-drill"
  }
};

export default function Layout({ children }: { children: ReactNode }) { return children; }
