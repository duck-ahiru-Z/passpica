import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  "title": "微分方程式の傾き場と指数関数の解 | passpica",
  "description": "微分方程式の傾き場と指数関数の解を大学受験向けの図解・演習で学習できます。",
  "alternates": {
    "canonical": "/learn/math/calculus3-differential-equation-visual"
  },
  "openGraph": {
    "title": "微分方程式の傾き場と指数関数の解 | passpica",
    "url": "/learn/math/calculus3-differential-equation-visual"
  }
};

export default function Layout({ children }: { children: ReactNode }) { return children; }
