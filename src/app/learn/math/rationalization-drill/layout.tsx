import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  "title": "有理化の計算ドリル | passpica",
  "description": "有理化の計算ドリルを大学受験向けの図解・演習で学習できます。",
  "alternates": {
    "canonical": "/learn/math/rationalization-drill"
  },
  "openGraph": {
    "title": "有理化の計算ドリル | passpica",
    "url": "/learn/math/rationalization-drill"
  }
};

export default function Layout({ children }: { children: ReactNode }) { return children; }
