import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  "title": "理想気体の状態方程式 PV=nRT | passpica",
  "description": "理想気体の状態方程式 PV=nRTを大学受験向けの図解・演習で学習できます。",
  "alternates": {
    "canonical": "/learn/chemistry/ideal-gas-visual"
  },
  "openGraph": {
    "title": "理想気体の状態方程式 PV=nRT | passpica",
    "url": "/learn/chemistry/ideal-gas-visual"
  }
};

export default function Layout({ children }: { children: ReactNode }) { return children; }
