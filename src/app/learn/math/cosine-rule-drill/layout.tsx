import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  "title": "余弦定理ドリル | passpica",
  "description": "余弦定理ドリルを大学受験向けの図解・演習で学習できます。",
  "alternates": {
    "canonical": "/learn/math/cosine-rule-drill"
  },
  "openGraph": {
    "title": "余弦定理ドリル | passpica",
    "url": "/learn/math/cosine-rule-drill"
  }
};

export default function Layout({ children }: { children: ReactNode }) { return children; }
