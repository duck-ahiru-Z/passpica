import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  "title": "水平投射・斜方投射ビジュアル装置 | passpica",
  "description": "水平投射・斜方投射ビジュアル装置を大学受験向けの図解・演習で学習できます。",
  "alternates": {
    "canonical": "/learn/physics/projectile-visual"
  },
  "openGraph": {
    "title": "水平投射・斜方投射ビジュアル装置 | passpica",
    "url": "/learn/physics/projectile-visual"
  }
};

export default function Layout({ children }: { children: ReactNode }) { return children; }
