import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  "title": "標本化とPCMデータ量シミュレーター | passpica",
  "description": "標本化とPCMデータ量シミュレーターを大学受験向けの図解・演習で学習できます。",
  "alternates": {
    "canonical": "/learn/information/pcm-sampling-visual"
  },
  "openGraph": {
    "title": "標本化とPCMデータ量シミュレーター | passpica",
    "url": "/learn/information/pcm-sampling-visual"
  }
};

export default function Layout({ children }: { children: ReactNode }) { return children; }
