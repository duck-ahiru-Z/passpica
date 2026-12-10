'use client';

import { useState, type FormEvent } from 'react';

export function MockFeedbackForm() {
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState('');
  const [sending, setSending] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;
    setSending(true);
    setStatus('');
    const form = event.currentTarget;
    const data = new FormData(form);
    try {
      const response = await fetch('/api/mock-feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message, website: data.get('website') }),
      });
      if (!response.ok) throw new Error('submit_failed');
      setMessage('');
      form.reset();
      setStatus('感想を送信しました。ありがとうございます。');
    } catch {
      setStatus('送信できませんでした。時間をおいてもう一度お試しください。');
    } finally {
      setSending(false);
    }
  }

  return (
    <section aria-labelledby="mock-feedback-heading" className="space-y-3 border-t border-gray-300 pt-4">
      <h2 id="mock-feedback-heading" className="font-bold">模試の感想を送る</h2>
      <p className="text-sm leading-6 text-slate-700">問題の感想や、気づいた誤りを教えてください。感想は運営者だけが確認し、サイト上には公開しません。名前・学校名など、個人が分かる情報は書かないでください。</p>
      <form onSubmit={submit} className="space-y-2">
        <label htmlFor="mock-feedback-message" className="block text-sm font-semibold">感想（2,000文字まで）</label>
        <textarea id="mock-feedback-message" name="message" required maxLength={2000} value={message} onChange={(event) => setMessage(event.target.value)} rows={5} className="w-full border border-slate-400 bg-white p-2 text-sm leading-6 focus-visible:outline-2 focus-visible:outline-blue-700" />
        <div className="absolute -left-[10000px] h-px w-px overflow-hidden" aria-hidden="true">
          <label htmlFor="mock-feedback-website">ウェブサイト</label>
          <input id="mock-feedback-website" name="website" tabIndex={-1} autoComplete="off" />
        </div>
        <button type="submit" disabled={sending || !message.trim()} className="retro-btn-classic disabled:opacity-50">{sending ? '送信しています…' : '感想を送信'}</button>
        {status && <p role="status" aria-live="polite" className="text-sm">{status}</p>}
      </form>
    </section>
  );
}
