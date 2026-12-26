import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  "title": "数列・隣接2項間の漸化式ドリル | passpica",
  "description": "数列・隣接2項間の漸化式ドリルを大学受験向けの図解・演習で学習できます。",
  "alternates": {
    "canonical": "/learn/math/sequence-drill"
  },
  "openGraph": {
    "title": "数列・隣接2項間の漸化式ドリル | passpica",
    "url": "/learn/math/sequence-drill"
  }
};

export default function Layout({ children }: { children: ReactNode }) { return children; }
