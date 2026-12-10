import type { Metadata } from 'next';
import { MockFeedbackAdmin } from '../MockFeedbackAdmin';

export const metadata: Metadata = {
  title: '模試の感想管理 | passpica',
  robots: { index: false, follow: false },
};

export default function MockFeedbackAdminPage() {
  return (
    <main className="mx-auto max-w-4xl space-y-5 px-4 py-8 font-sans text-slate-800">
      <nav aria-label="パンくずリスト" className="text-xs text-slate-600"><a href="/mock" className="text-blue-800 underline">情報Ⅰ 予想模試</a> &gt; 管理者</nav>
      <header className="border-b border-gray-300 pb-3">
        <h1 className="text-2xl font-bold">模試の感想</h1>
        <p className="mt-2 text-sm leading-6">このページは管理者用です。感想の閲覧には管理者パスワードが必要です。</p>
      </header>
      <MockFeedbackAdmin />
    </main>
  );
}
