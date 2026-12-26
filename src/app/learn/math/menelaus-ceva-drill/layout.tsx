import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  "title": "メネラウス・チェバの定理 | passpica",
  "description": "メネラウス・チェバの定理を大学受験向けの図解・演習で学習できます。",
  "alternates": {
    "canonical": "/learn/math/menelaus-ceva-drill"
  },
  "openGraph": {
    "title": "メネラウス・チェバの定理 | passpica",
    "url": "/learn/math/menelaus-ceva-drill"
  }
};

export default function Layout({ children }: { children: ReactNode }) { return children; }
