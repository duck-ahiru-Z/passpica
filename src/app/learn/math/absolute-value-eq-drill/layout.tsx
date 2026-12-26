import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  "title": "絶対値を含む方程式ドリル | passpica",
  "description": "絶対値を含む方程式ドリルを大学受験向けの図解・演習で学習できます。",
  "alternates": {
    "canonical": "/learn/math/absolute-value-eq-drill"
  },
  "openGraph": {
    "title": "絶対値を含む方程式ドリル | passpica",
    "url": "/learn/math/absolute-value-eq-drill"
  }
};

export default function Layout({ children }: { children: ReactNode }) { return children; }
