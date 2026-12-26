import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  "title": "無機工業化学の製造プロセスフロー図 | passpica",
  "description": "無機工業化学の製造プロセスフロー図を大学受験向けの図解・演習で学習できます。",
  "alternates": {
    "canonical": "/learn/chemistry/industrial-process"
  },
  "openGraph": {
    "title": "無機工業化学の製造プロセスフロー図 | passpica",
    "url": "/learn/chemistry/industrial-process"
  }
};

export default function Layout({ children }: { children: ReactNode }) { return children; }
