import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  "title": "ベクトルの内積・なす角 | passpica",
  "description": "ベクトルの内積・なす角を大学受験向けの図解・演習で学習できます。",
  "alternates": {
    "canonical": "/learn/math/vector-dot-product-drill"
  },
  "openGraph": {
    "title": "ベクトルの内積・なす角 | passpica",
    "url": "/learn/math/vector-dot-product-drill"
  }
};

export default function Layout({ children }: { children: ReactNode }) { return children; }
