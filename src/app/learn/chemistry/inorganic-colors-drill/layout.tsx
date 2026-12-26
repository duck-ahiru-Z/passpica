import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  "title": "化学 無機イオン反応・色の判定ドリル | passpica",
  "description": "化学 無機イオン反応・色の判定ドリルを大学受験向けの図解・演習で学習できます。",
  "alternates": {
    "canonical": "/learn/chemistry/inorganic-colors-drill"
  },
  "openGraph": {
    "title": "化学 無機イオン反応・色の判定ドリル | passpica",
    "url": "/learn/chemistry/inorganic-colors-drill"
  }
};

export default function Layout({ children }: { children: ReactNode }) { return children; }
