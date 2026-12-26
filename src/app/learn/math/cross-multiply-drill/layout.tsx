import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  "title": "たすき掛け因数分解ドリル | passpica",
  "description": "たすき掛け因数分解ドリルを大学受験向けの図解・演習で学習できます。",
  "alternates": {
    "canonical": "/learn/math/cross-multiply-drill"
  },
  "openGraph": {
    "title": "たすき掛け因数分解ドリル | passpica",
    "url": "/learn/math/cross-multiply-drill"
  }
};

export default function Layout({ children }: { children: ReactNode }) { return children; }
