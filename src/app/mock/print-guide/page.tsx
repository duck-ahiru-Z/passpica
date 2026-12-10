import Link from 'next/link';

export const metadata = { title: '模試を印刷して解く | passpica' };

const printServices = [
  { name: 'セブン‐イレブン', href: 'https://www.sej.co.jp/services/multicopy/print.html' },
  { name: 'ファミリーマート', href: 'https://www.family.co.jp/services/print/print.html' },
  { name: 'ローソン', href: 'https://www.lawson.co.jp/sp/service/others/multicopy/service.html' },
];

export default function MockExamPrintGuidePage() {
  return (
    <main className="mx-auto max-w-3xl space-y-6 px-4 py-8 font-sans text-slate-800">
      <nav aria-label="パンくずリスト" className="text-xs text-slate-600">
        <Link href="/">トップ</Link> &gt; <Link href="/mock">情報Ⅰ 予想模試</Link> &gt; 印刷ガイド
      </nav>

      <header className="border-b border-gray-300 pb-4">
        <p className="text-xs font-semibold text-slate-600">情報Ⅰ 予想模試</p>
        <h1 className="my-2 text-2xl font-bold">問題は印刷して解くのもおすすめ</h1>
        <p className="text-sm leading-6">
          紙にメモを書き込みながら、時間を計って解くと本番に近い練習になります。
          問題冊子とマークシートを印刷し、解答・解説は解き終わるまで見ないようにしてみましょう。
        </p>
      </header>

      <section aria-labelledby="usb-heading" className="space-y-2">
        <h2 id="usb-heading" className="font-bold">USBメモリーから印刷する</h2>
        <ol className="list-decimal space-y-1 pl-5 text-sm leading-6">
          <li>問題冊子とマークシートのPDFを開き、ダウンロードします。</li>
          <li>PDFをUSBメモリーにコピーして、コンビニのマルチコピー機に挿します。</li>
          <li>画面で「プリント」または「文書プリント」を選び、PDFと白黒・A4を指定して印刷します。</li>
        </ol>
        <p className="text-sm leading-6">
          白黒A4は1ページ10円前後が目安です。必要なPDFだけ選べば費用を抑えられます。
          USBメモリーの種類や操作名は、店舗やコピー機によって異なることがあります。
        </p>
      </section>

      <section aria-labelledby="phone-heading" className="space-y-2 border-t border-gray-300 pt-4">
        <h2 id="phone-heading" className="font-bold">スマートフォンから印刷する</h2>
        <p className="text-sm leading-6">
          PDFをスマートフォンに保存し、利用するコンビニの公式アプリやネットプリントサービスから登録します。
          店頭では予約番号やQRコードを使う方法、コピー機とスマートフォンをWi-Fiで接続する方法があります。
        </p>
        <p className="text-sm leading-6">
          アプリの利用料が無料でも、印刷料金はかかります。料金はサービスで異なり、たとえばセブン‐イレブンの
          店内Wi-Fiでスマートフォンから普通紙に印刷する場合、白黒は1枚20円です。
          USBメモリーからの印刷より高くなることがあるので、印刷前に画面の料金を確認してください。
        </p>
      </section>

      <section aria-labelledby="official-heading" className="space-y-2 border-t border-gray-300 pt-4">
        <h2 id="official-heading" className="font-bold">各社の案内</h2>
        <ul className="list-disc space-y-1 pl-5 text-sm">
          {printServices.map((service) => (
            <li key={service.name}>
              <a href={service.href} target="_blank" rel="noreferrer" className="text-blue-800 underline underline-offset-2">
                {service.name}のマルチコピー機・プリント案内 ↗
              </a>
            </li>
          ))}
        </ul>
        <p className="text-xs leading-5 text-slate-600">料金や使えるメディアは変更される場合があります。最新情報は各社の案内と店頭の表示をご確認ください。</p>
      </section>

      <p className="border-t border-gray-300 pt-4 text-sm">
        <Link href="/mock/round01" className="text-blue-800 underline underline-offset-2">第1回の問題冊子・マークシートを開く →</Link>
      </p>
      <Link href="/mock" className="text-sm text-blue-800 underline underline-offset-2">← 模試一覧へ戻る</Link>
    </main>
  );
}
