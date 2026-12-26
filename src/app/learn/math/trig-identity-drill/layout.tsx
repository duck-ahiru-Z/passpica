import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  "title": "三角比の相互関係ドリル | passpica",
  "description": "三角比の相互関係ドリルを大学受験向けの図解・演習で学習できます。",
  "alternates": {
    "canonical": "/learn/math/trig-identity-drill"
  },
  "openGraph": {
    "title": "三角比の相互関係ドリル | passpica",
    "url": "/learn/math/trig-identity-drill"
  }
};

export default function Layout({ children }: { children: ReactNode }) { return children; }
