import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  "title": "正弦定理と外接円ドリル | passpica",
  "description": "正弦定理と外接円ドリルを大学受験向けの図解・演習で学習できます。",
  "alternates": {
    "canonical": "/learn/math/sine-rule-drill"
  },
  "openGraph": {
    "title": "正弦定理と外接円ドリル | passpica",
    "url": "/learn/math/sine-rule-drill"
  }
};

export default function Layout({ children }: { children: ReactNode }) { return children; }
