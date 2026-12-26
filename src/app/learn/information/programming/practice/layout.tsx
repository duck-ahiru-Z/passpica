import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  "title": "情報I programming practice | passpica",
  "description": "情報I programming practiceを大学受験向けの図解・演習で学習できます。",
  "alternates": {
    "canonical": "/learn/information/programming/practice"
  },
  "openGraph": {
    "title": "情報I programming practice | passpica",
    "url": "/learn/information/programming/practice"
  }
};

export default function Layout({ children }: { children: ReactNode }) { return children; }
