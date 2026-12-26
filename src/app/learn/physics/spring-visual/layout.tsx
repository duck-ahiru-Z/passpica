import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  "title": "ばねの伸び・復元力・弾性エネルギービジュアル | passpica",
  "description": "ばねの伸び・復元力・弾性エネルギービジュアルを大学受験向けの図解・演習で学習できます。",
  "alternates": {
    "canonical": "/learn/physics/spring-visual"
  },
  "openGraph": {
    "title": "ばねの伸び・復元力・弾性エネルギービジュアル | passpica",
    "url": "/learn/physics/spring-visual"
  }
};

export default function Layout({ children }: { children: ReactNode }) { return children; }
