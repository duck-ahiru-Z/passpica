import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  "title": "波の重ね合わせ・干渉ビジュアル | passpica",
  "description": "波の重ね合わせ・干渉ビジュアルを大学受験向けの図解・演習で学習できます。",
  "alternates": {
    "canonical": "/learn/physics/wave-superposition-visual"
  },
  "openGraph": {
    "title": "波の重ね合わせ・干渉ビジュアル | passpica",
    "url": "/learn/physics/wave-superposition-visual"
  }
};

export default function Layout({ children }: { children: ReactNode }) { return children; }
