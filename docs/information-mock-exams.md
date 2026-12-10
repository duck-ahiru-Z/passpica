# 情報Ⅰ 予想模試の運用

## ローカル起動と機能

`npm install` の後、`npm run dev` で起動して `/mock` を開きます。公開中は第1回のみで、問題・マークシート・解答のPDF 3点と個人採点はデータベースなしで動きます。第2〜10回の資料は公開領域に置かず、一覧では準備中と表示します。下書きと採点結果は利用中のブラウザーの localStorage に保存され、別の端末とは共有されません。採点送信時は、データベースが利用可能であれば、解答・得点を模試の集計と問題改善のためサーバーに保存します。保存内容と期間は画面上で送信前に案内します。

## Neon と Vercel の設定

全体統計を保存する場合だけ、Neon の無料 PostgreSQL プロジェクトを用意し、近いリージョン（例: AWS Singapore）で接続文字列を取得します。Neon の現在の無料枠・休眠条件は[公式プラン](https://neon.com/docs/introduction/plans)を確認してください。休眠回避の定期アクセスは設定しません。再接続は利用時に行われます。

接続文字列は `.env.local` の `DATABASE_URL` に設定します。本番では Vercel の Project Settings → Environment Variables で Production に追加し、プレビュー環境は別の Neon ブランチ/DBを使ってください。値を Git、画面、クライアントコードに含めないでください。

Neon の SQL Editor で `database/migrations/0001_mock_exam_aggregates.sql` の内容を実行します。設定後、`/mock/round01` の統計欄がDB未設定表示から変わり、採点後に統計が記録されることを確認します。DB未設定・障害時も個人採点は利用可能です。

Neon の公式[Next.js 接続ガイド](https://neon.com/docs/guides/nextjs)に沿って Serverless Driver を使用しています。現行無料枠は更新されるため、運用前に公式プランを確認してください。自動的な常時起動や定期バックアップジョブは追加していません。

## データ、保持、エクスポート、復元

採点時に、ブラウザー生成のランダムID、回・版、マーク回答、得点、送信日時を保存します。名前やメールアドレスは取得しません。同一ブラウザー・同一回・同一版の重複登録は一件に制限し、同一IP由来の登録は1時間に20件までに制限します。IPアドレス由来の値は復元できない形式のハッシュにして、レート制限テーブルに分けて保存します。利用目的は模試の参考統計と問題改善です。送信前に画面で説明し、受験者がこの用途を確認して採点操作を行えるようにします。12か月を過ぎた集計は表示対象から外し、統計参照または次の投稿時に物理削除します。サイトへのアクセスが長期間ない場合、休眠回避の定期アクセスはせず、次のDB利用時に削除します。10件未満は人数だけ表示します。

運用者は `pg_dump "$DATABASE_URL" --format=custom --file=mock-exams.dump` でバックアップし、`pg_restore --clean --if-exists --dbname="$DATABASE_URL" mock-exams.dump` で復元できます。CSVが必要な場合は `psql "$DATABASE_URL" -c "COPY (SELECT round_id, version, total_score, section_scores, submitted_at FROM mock_exam_attempts) TO STDOUT WITH CSV HEADER" > mock-exams.csv` を使います。バックアップ/CSVは非公開の安全な場所に保管し、リポジトリへ追加しないでください。管理者向けの設問別集計は `npm run export:mock-analytics` で個人識別子や個々の回答を含めず生成します。個々の受験結果を確認する必要がある場合は、認証済みの安全なDB接続から管理者が直接確認してください。CSVやバックアップは非公開の安全な場所に保管し、不要になったら削除してください。

## 模試の追加・改訂

1. 公開する回の完成版PDFだけを `public/mock-pdfs/` に追加します。準備中の回のPDFは公開領域に置きません。
2. `src/data/mock-exams/keys.json` に一意の `id` と新しい `version`、欄順、回答文字列、配点を追加します。回答はマーク数と同じ長さの文字列にします。
3. `src/lib/mockExams/availability.ts` の公開ID一覧に回のIDを追加し、`source-manifest.json` に公開PDFの SHA-256 を登録してソース資料との一致を確認します。
4. `npm run test:mock-exams`、型チェック、lint、build を実行してから公開します。版を変えると旧版の統計とは分離されます。

採点キーはサーバー側の `keys.json` に置きます。ブラウザーへ渡すのは欄IDと公開PDF URLだけです。
