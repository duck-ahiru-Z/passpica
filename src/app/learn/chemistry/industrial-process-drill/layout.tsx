import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  "title": "化学 工業的製法・工程判断ドリル | passpica",
  "description": "化学 工業的製法・工程判断ドリルを大学受験向けの図解・演習で学習できます。",
  "alternates": {
    "canonical": "/learn/chemistry/industrial-process-drill"
  },
  "openGraph": {
    "title": "化学 工業的製法・工程判断ドリル | passpica",
    "url": "/learn/chemistry/industrial-process-drill"
  }
};

export default function Layout({ children }: { children: ReactNode }) { return children; }
