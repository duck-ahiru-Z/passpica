import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  "title": "ベクトル・交点位置ベクトルドリル | passpica",
  "description": "ベクトル・交点位置ベクトルドリルを大学受験向けの図解・演習で学習できます。",
  "alternates": {
    "canonical": "/learn/math/vector-drill"
  },
  "openGraph": {
    "title": "ベクトル・交点位置ベクトルドリル | passpica",
    "url": "/learn/math/vector-drill"
  }
};

export default function Layout({ children }: { children: ReactNode }) { return children; }
