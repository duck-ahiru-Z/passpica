# 情報Ⅰ 予想模試の運用

## ローカル起動と機能

`npm install` の後、`npm run dev` で起動して `/mock` を開きます。公開中は第1回のみで、問題・マークシート・解答のPDF 3点と個人採点はデータベースなしで動きます。第2〜10回の資料は公開領域に置かず、一覧では準備中と表示します。下書きと採点結果は利用中のブラウザーの localStorage に保存され、別の端末とは共有されません。採点時は、データベースが利用可能であれば解答・得点を利用状況確認と問題改善のため保存します。保存期間に上限はありません。送信前に画面で保存内容と用途を案内します。

## Neon と Vercel の設定

全体統計を保存する場合だけ、Neon の無料 PostgreSQL プロジェクトを用意し、近いリージョン（例: AWS Singapore）で接続文字列を取得します。Neon の現在の無料枠・休眠条件は[公式プラン](https://neon.com/docs/introduction/plans)を確認してください。休眠回避の定期アクセスは設定しません。再接続は利用時に行われます。

接続文字列は `.env.local` の `DATABASE_URL` に設定します。本番では Vercel の Project Settings → Environment Variables で Production に追加し、プレビュー環境は別の Neon ブランチ/DBを使ってください。値を Git、画面、クライアントコードに含めないでください。

Neon の SQL Editor で `database/migrations/0001_mock_exam_aggregates.sql` と `database/migrations/0002_mock_exam_feedback.sql` の内容を実行します。Vercel の Environment Variables に `MOCK_FEEDBACK_ADMIN_PASSWORD` を設定してください（16文字以上の推測されにくい値）。設定後、`/mock/round01` の統計欄がDB未設定表示から変わり、採点後に統計が記録されることを確認します。DB未設定・障害時も個人採点は利用可能です。

Neon の公式[Next.js 接続ガイド](https://neon.com/docs/guides/nextjs)に沿って Serverless Driver を使用しています。現行無料枠は更新されるため、運用前に公式プランを確認してください。自動的な常時起動や定期バックアップジョブは追加していません。

## データ、保持、エクスポート、復元

採点時に、ブラウザー生成のランダムID、回・版、マーク回答、得点、送信日時を保存します。名前やメールアドレスは取得しません。同一ブラウザー・同一回・同一版の重複登録は一件に制限します。同一IP由来の投稿は1時間に20件までに制限し、IPアドレス由来の値は復元できない形式のハッシュにして別テーブルに保存します。採点データに保存期限は設けません。利用目的は利用状況の把握、参考統計、問題改善です。10件未満は人数だけ表示します。公開画面には個々の得点や回答を表示せず、10件以上の場合も中央値だけを公開します。平均点・最低最高点・得点分布・大問別得点は公開しません。

運用者は `pg_dump "$DATABASE_URL" --format=custom --file=mock-exams.dump` でバックアップし、`pg_restore --clean --if-exists --dbname="$DATABASE_URL" mock-exams.dump` で復元できます。CSVが必要な場合は `psql "$DATABASE_URL" -c "COPY (SELECT round_id, version, total_score, section_scores, submitted_at FROM mock_exam_attempts) TO STDOUT WITH CSV HEADER" > mock-exams.csv` を使います。バックアップ/CSVは非公開の安全な場所に保管し、リポジトリへ追加しないでください。管理者向けの集計出力は `npm run export:mock-analytics` で保存されている全期間の設問別正答率・無回答率・回答分布と受験件数を、個人識別子を含めず生成します。

## 模試の追加・改訂

1. 公開する回の完成版PDFだけを `public/mock-pdfs/` に追加します。準備中の回のPDFは公開領域に置きません。
2. `src/data/mock-exams/keys.json` に一意の `id` と新しい `version`、欄順、回答文字列、配点を追加します。回答はマーク数と同じ長さの文字列にします。
3. `src/lib/mockExams/availability.ts` の公開ID一覧に回のIDを追加し、`source-manifest.json` に公開PDFの SHA-256 を登録してソース資料との一致を確認します。
4. `npm run test:mock-exams`、型チェック、lint、build を実行してから公開します。版を変えると旧版の統計とは分離されます。

採点キーはサーバー側の `keys.json` に置きます。ブラウザーへ渡すのは欄IDと公開PDF URLだけです。


## 感想フォームと管理者ページ

模試一覧ページの感想フォームに届いた内容は、サイト上には公開せず、Neon の `mock_exam_feedback` に保存します。フォームには氏名・学校名などを書かないよう案内します。管理者は `/mock/feedback-admin` にアクセスし、`MOCK_FEEDBACK_ADMIN_PASSWORD` でログインして最新500件を確認できます。ログイン状態は8時間で切れ、管理画面から個別に削除できます。感想本文は自動削除しません。公開フォームは同一IP由来で1時間に5件まで、管理者ログインは1時間に10回までです。
