import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  "title": "化学 炎色反応・元素識別ドリル | passpica",
  "description": "化学 炎色反応・元素識別ドリルを大学受験向けの図解・演習で学習できます。",
  "alternates": {
    "canonical": "/learn/chemistry/flame-reaction-drill"
  },
  "openGraph": {
    "title": "化学 炎色反応・元素識別ドリル | passpica",
    "url": "/learn/chemistry/flame-reaction-drill"
  }
};

export default function Layout({ children }: { children: ReactNode }) { return children; }
