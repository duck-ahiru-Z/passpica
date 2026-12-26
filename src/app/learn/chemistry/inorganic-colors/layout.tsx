import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  "title": "無機物質の色と沈殿・イオン反応シミュレーター | passpica",
  "description": "無機物質の色と沈殿・イオン反応シミュレーターを大学受験向けの図解・演習で学習できます。",
  "alternates": {
    "canonical": "/learn/chemistry/inorganic-colors"
  },
  "openGraph": {
    "title": "無機物質の色と沈殿・イオン反応シミュレーター | passpica",
    "url": "/learn/chemistry/inorganic-colors"
  }
};

export default function Layout({ children }: { children: ReactNode }) { return children; }
