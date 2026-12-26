import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  "title": "有機・高分子3D分子モデルビューア（立体構造） | passpica",
  "description": "有機・高分子3D分子モデルビューア（立体構造）を大学受験向けの図解・演習で学習できます。",
  "alternates": {
    "canonical": "/learn/chemistry/organic-3d"
  },
  "openGraph": {
    "title": "有機・高分子3D分子モデルビューア（立体構造） | passpica",
    "url": "/learn/chemistry/organic-3d"
  }
};

export default function Layout({ children }: { children: ReactNode }) { return children; }
