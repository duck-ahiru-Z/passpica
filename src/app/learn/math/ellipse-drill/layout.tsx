import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  "title": "2次曲線の焦点と方程式（楕円） | passpica",
  "description": "2次曲線の焦点と方程式（楕円）を大学受験向けの図解・演習で学習できます。",
  "alternates": {
    "canonical": "/learn/math/ellipse-drill"
  },
  "openGraph": {
    "title": "2次曲線の焦点と方程式（楕円） | passpica",
    "url": "/learn/math/ellipse-drill"
  }
};

export default function Layout({ children }: { children: ReactNode }) { return children; }
