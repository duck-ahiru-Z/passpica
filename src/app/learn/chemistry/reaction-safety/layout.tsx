import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  "title": "急激な化学反応と安全対策学習まとめ | passpica",
  "description": "急激な化学反応と安全対策学習まとめを大学受験向けの図解・演習で学習できます。",
  "alternates": {
    "canonical": "/learn/chemistry/reaction-safety"
  },
  "openGraph": {
    "title": "急激な化学反応と安全対策学習まとめ | passpica",
    "url": "/learn/chemistry/reaction-safety"
  }
};

export default function Layout({ children }: { children: ReactNode }) { return children; }
