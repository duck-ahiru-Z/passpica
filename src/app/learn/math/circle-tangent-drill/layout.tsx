import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  "title": "図形と方程式・円の接線ドリル | passpica",
  "description": "図形と方程式・円の接線ドリルを大学受験向けの図解・演習で学習できます。",
  "alternates": {
    "canonical": "/learn/math/circle-tangent-drill"
  },
  "openGraph": {
    "title": "図形と方程式・円の接線ドリル | passpica",
    "url": "/learn/math/circle-tangent-drill"
  }
};

export default function Layout({ children }: { children: ReactNode }) { return children; }
