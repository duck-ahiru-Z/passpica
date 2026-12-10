'use client';

import { useCallback, useEffect, useState, type FormEvent } from 'react';

type FeedbackItem = { id: string; message: string; submitted_at: string };

export function MockFeedbackAdmin() {
  const [items, setItems] = useState<FeedbackItem[] | null>(null);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/mock-feedback', { cache: 'no-store' });
      if (response.status === 401) { setItems(null); setError(''); return; }
      if (!response.ok) throw new Error('load_failed');
      const data = await response.json() as { items: FeedbackItem[] };
      setItems(data.items);
      setError('');
    } catch {
      setItems(null);
      setError('感想を読み込めません。データベースの設定を確認してください。');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { void load(); }, [load]);

  async function login(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    try {
      const response = await fetch('/api/mock-feedback/admin', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ password }) });
      if (!response.ok) {
        const data = await response.json() as { error?: string };
        throw new Error(data.error === 'admin_password_not_configured' ? '管理者パスワードがまだ設定されていません。' : 'パスワードを確認してください。');
      }
      setPassword('');
      await load();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'ログインできませんでした。');
    }
  }

  async function logout() {
    await fetch('/api/mock-feedback/admin', { method: 'DELETE' });
    setItems(null);
  }

  async function remove(item: FeedbackItem) {
    if (!window.confirm('この感想を削除します。よろしいですか。')) return;
    const response = await fetch('/api/mock-feedback', { method: 'DELETE', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id: item.id }) });
    if (!response.ok) { setError('削除できませんでした。'); return; }
    setItems((current) => current?.filter((entry) => entry.id !== item.id) ?? []);
  }

  if (loading && items === null) return <p role="status">確認しています…</p>;
  if (items === null) return (
    <form onSubmit={login} className="max-w-md space-y-3">
      <label htmlFor="mock-feedback-admin-password" className="block text-sm font-semibold">管理者パスワード</label>
      <input id="mock-feedback-admin-password" type="password" autoComplete="current-password" value={password} onChange={(event) => setPassword(event.target.value)} required className="w-full border border-slate-400 bg-white p-2" />
      {error && <p role="alert" className="text-sm text-red-800">{error}</p>}
      <button type="submit" className="retro-btn-classic">ログイン</button>
    </form>
  );

  return (
    <section className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm font-semibold">受信 {items.length} 件（最新500件を表示）</p>
        <button type="button" onClick={logout} className="retro-btn-classic">ログアウト</button>
      </div>
      {error && <p role="alert" className="text-sm text-red-800">{error}</p>}
      {items.length === 0 ? <p className="text-sm">まだ感想はありません。</p> : (
        <ol className="divide-y divide-gray-300 border-y border-gray-300">
          {items.map((item) => (
            <li key={item.id} className="space-y-2 py-3">
              <p className="whitespace-pre-wrap break-words text-sm leading-6">{item.message}</p>
              <div className="flex items-center justify-between gap-3 text-xs text-slate-600">
                <time dateTime={item.submitted_at}>{new Date(item.submitted_at).toLocaleString('ja-JP')}</time>
                <button type="button" onClick={() => remove(item)} className="text-red-800 underline underline-offset-2">削除</button>
              </div>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}
