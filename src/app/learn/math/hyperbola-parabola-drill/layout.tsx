import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  "title": "2次曲線の焦点と方程式（双曲線・放物線） | passpica",
  "description": "2次曲線の焦点と方程式（双曲線・放物線）を大学受験向けの図解・演習で学習できます。",
  "alternates": {
    "canonical": "/learn/math/hyperbola-parabola-drill"
  },
  "openGraph": {
    "title": "2次曲線の焦点と方程式（双曲線・放物線） | passpica",
    "url": "/learn/math/hyperbola-parabola-drill"
  }
};

export default function Layout({ children }: { children: ReactNode }) { return children; }
