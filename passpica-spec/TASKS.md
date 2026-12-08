# 作業計画・進捗管理

初回公開目標：2026-12-20（日）。工程は目安であり、未検証を完了扱いしない。機能実装と教材生成を独立させ、共通インターフェースが固まった時点で並行化可能とする。複数の作業が同じファイルを変更しないよう担当範囲を分ける。

| 期限目安 | 工程 | 完了条件 |
|---|---|---|
| 12/10 | 調査・仕様照合 | 既存エンジン・公式表記・回帰テスト・既存UIを記録 |
| 12/12 | 教材基盤 | ルート・スキーマ・レイアウト・例題接続・問題UI・CI |
| 12/14 | 可視化基盤 | 共通操作・履歴・配列/変数/探索/整列・実行同期 |
| 12/16 | 初級編 | B01～B28、確認問題、章末、レビュー |
| 12/17 | 中級編 | I01～I28、確認問題、章末、レビュー |
| 12/18 | 上級編 | A01～A27、確認問題、章末、レビュー |
| 12/19 | 総合演習・最終確認 | 独自10題目標、全自動テスト、主要画面確認 |
| 12/20 | 公開準備・最終判定 | テスト結果・公開対象・未完了を記録、公開ルールに従う |

## 優先順位
P0：既存エディタ回帰、3コースとレベル別文体、教材/問題分離、基礎・中級・上級主要講座、変数/配列/最大最小/探索/整列、操作・実行同期、確認問題・章末・総合問題、スマホ、CI。P1：診断、進捗、早見表、時間軸・比較実験、追加総合問題、トレース入力。P2：ランダム問題生成、統計、印刷、その他発展。未完成は明示して公開対象から外す。P0が欠ける場合は限定公開として報告し、全講座完成とはしない。

## 実装タスク
- [x] T01 既存構造・文法・ライセンス・テスト調査
- [x] T02 変更前の回帰テスト固定
- [x] T03 教材スキーマとルーティング、CI検査
- [x] T04 レベル別の共通レイアウトと入口
- [x] T05 変数・繰り返し・最大値で試作、教材テンプレート確定
- [x] T06 既存ランタイム接続、履歴、制限、エラー処理
- [x] T07 共通再生・停止・速度・ステップ・巻き戻し
- [ ] T08 配列、グリッド、分岐、関数、トレース、時間軸表示
- [ ] T09 探索・整列・最大最小実験、比較回数の検証（教材と独立計数検査は完了。比較実験UIは未実装）
- [x] T10 総合問題バンク・提出後採点・解説・実行例
- [x] T11 初級教材・章末問題
- [x] T12 中級教材・章末問題
- [x] T13 上級教材・章末問題
- [x] T14 総合演習・独自問題レビュー
- [ ] T15 診断、進捗、早見表（余力に応じて）
- [ ] T16 全サンプル実行・正答検証・独立レビュー
- [ ] T17 PC/スマホ・アクセシビリティ・既存回帰
- [ ] T18 公開対象確定、既存ルールに従って公開準備

## 各作業後の記録
日付、タスクID、変更ファイル、実装内容、実行した検査と結果、未検証・不具合、次のタスクを記載。失敗したコマンドも隠さない。教材はID単位で draft / reviewed / published を追跡。目標83講、確認問題249問、章末12章×4～6問、総合10題×4～6小問。数は目標であり、品質確認済みの件数を別に報告する。

## 実施ログ

### 2026-12-09 — T01 既存構造・文法・ライセンス・テスト調査
- 変更ファイル: `AGENTS.md`、`passpica-spec/README.md`、`OVERVIEW.md`、`CURRICULUM.md`、`CONTENT_GUIDELINES.md`、`ARCHITECTURE.md`、`VISUALIZATION.md`、`DESIGN.md`、`TESTING.md`、`TASKS.md`（仕様を配置・開始指示を追加。commit `3647954`）。
- 既存構造: Next.js App Router 16.2.4。学習ポータルは `src/app/learn/page.tsx`、情報I教材は `src/app/learn/information/`、擬似言語プリセットは `src/data/pseudo-lang/`、専用検査は `scripts/verify-pseudo-lang-runner.mjs`。入口カード定義を追加すればポータルに載せられる。
- 実行器: 既存 `/learn/information/pseudo-lang` のクライアントページ内に `createRunner` があり、ジェネレーターが実行行と変数取得関数を返す。配列起点、入力・出力、制限、エラー等もこのページ内で扱う。専用検査はページから実行器を抽出して14プリセットと境界動作を実行する。別実行器は作らず、このコードを共通モジュールへ最小限切り出して既存画面からも共有する方向。
- UI: 既存ポータルは分野・難易度による教材カード一覧、教材と実験ツールが同じ一覧にある。既存エディタはretro系の枠・ボタンとSlate/Blue系配色。新講座も現サイト部品・余白を踏襲する。
- ルート: `/learn/information/pseudo-lang` は維持。仕様候補の `/learn/information/programming` を新入口にし、講座slugの動的ルートを検討。Next 16のローカル文書 `01-app/01-getting-started/03-layouts-and-pages.md` と `03-api-reference/03-file-conventions/dynamic-routes.md` を確認（`params` はPromise）。
- 文法・内容根拠: 大学入試センターの令和9年度Q&Aは共通テスト独自のプログラム表記を使うと説明。独自教材を作成し、公式問題冊子・図版・解説の転載は避け、公式ページへリンクする。公式Q&A: https://www.dnc.ac.jp/kyotsu/faq.html 。試作問題・過去問は公式配布元の公開情報に照らし、実際の表記と当ランタイムの差を明記する。
- 配備・費用: リポジトリREADMEにVercelの設定説明、`.gitignore` に`.vercel`がある。新しい有料依存・外部実行サービスは不要。公開デプロイは仕様どおり行わない。
- 検査: `npm run test:pseudo-lang` 成功（14プリセット＋実行器エッジ検査）。対象ESLint成功。`npx tsc --noEmit` は実行したが、このログ時点で長時間出力がなく終了コード未取得のため未確認。
- 未確認: 本番設定と現行公開内容との同期、ライセンスの一元方針（明示的なコードライセンス文書は見つからず）、ブラウザでの現行エディタ視覚回帰、型検査完了。公式表記は教材個別にレビューする。
- 次: T02で回帰基準を記録・補強し、T03で型付き教材・問題データ、slug検査、入口と教材ルートの基盤を追加。

### 2026-12-09 — T02 変更前の回帰テスト固定
- 変更ファイル: `passpica-spec/TASKS.md`。
- 変更前基準: 既存の専用検査がテンプレート選択肢と全14プリセットの期待出力を確認し、入力・厳密な整数読取・配列/添字・ループ・演算・出力/ステップ制限などを検査することを確認した。
- 検査: `npm run test:pseudo-lang` 成功（14プリセットと実行器エッジ検査）。`npx eslint src/app/learn/information/pseudo-lang/page.tsx src/data/pseudo-lang scripts/verify-pseudo-lang-runner.mjs` 成功。`npx tsc --noEmit` 成功（終了コード0、無出力）。`git diff --check` 成功。
- 判断: 既存検査を流用し、実行器抽出後も同じテストを必須回帰として実行する。新しい機能の期待結果は教材例に合わせて個別追加する。
- 未検証: 実ブラウザ上で既存エディタを操作する画面回帰。
- 次: T03の教材データ基盤と、既存実行器を共有可能にする最小抽出に着手。

### 2026-12-09 — T03/T04/T06 初回縦切り実装
- 変更ファイル: `src/lib/pseudoLangRunner.ts`、`src/app/learn/information/pseudo-lang/page.tsx`、`src/data/information-programming/`、`src/app/learn/information/programming/`、`src/app/learn/page.tsx`、`scripts/verify-information-programming.mjs`、`scripts/verify-pseudo-lang-runner.mjs`、`package.json`。
- T03: 83講のID・slug・レベル・章・目標・可視化・前提・所要時間・発展区分・公開状態を型付きデータ化。講座本文、実行例、問題を別データにし、重複ID/slug/example、参照切れ、前提の循環、レベル別講数、公開教材の問題数と正答範囲を検査する専用スクリプトを `test:all` 自動検出対象に追加。
- T04: `/learn/information/programming` の入口、初級/中級/上級の説明と公開数表示、既存ポータルカードを追加。`/learn/information/pseudo-lang` は維持。Next 16の動的`params` Promise形式と `generateStaticParams` を使用し、未公開講は静的生成・リンクから除外。
- T06: 既存ページ内の実行器関数本体を変更せず `src/lib/pseudoLangRunner.ts` に移し、新講座と旧エディタで共有。教材側は実際のyieldイベントから実行行・変数スナップショット・出力を表示し、ステップ実行・最終実行・リセット・実行エラー・最大200件の履歴を実装。
- 初回教材: B01～B03を執筆。各講に短い解説、実行できる例、予測と変更課題、独立した確認問題3問と解説。既存実行器で各サンプルの実際の出力を照合して公開状態にした。ほか80講は目標と基本メタデータのみのdraftで、本文・問題は未作成。問題バンクは現在9問のみ。
- 検査: `npm run test:pseudo-lang` 成功（14プリセット、実行器回帰）。`npm run test:information-programming` 成功（83講、前提グラフ、公開3講、実行例出力、9問）。対象ESLint成功。`npx tsc --noEmit` 成功。
- ビルド: `npm run build`（Turbopack）は既存 `katex.min.css` の処理で子プロセスを起動できず失敗。公式CLI文書にあるWebpack経路で再試行し、生成先権限エラー後に作業フォルダ内 `.next` の生成キャッシュを再作成。`npm run build -- --webpack` は許可済みの作業フォルダ出力で成功し、新しい入口と `/b01`～`/b03` を含む130ページを生成。Browserslistの古いデータ通知あり。
- 画面確認: CUAのブラウザから `localhost:3003` および開発サーバー表示アドレスへ接続を試したが、接続タイムアウト。実画面の目視、操作・モバイル確認は未完了。公開環境へはデプロイしていない。
- 未完了: T05（繰り返し・最大値まで教材試作）、T07（再生/停止・巻き戻し・速度）、T08（配列/グリッド/分岐/関数/時間軸の各表示）、T09（探索・整列・比較回数）、T10（試験モード等）、T11～T14（残り80講・章末/総合問題）、T15～T18。中級/上級の文体と教材品質、独立レビュー、ブラウザ実画面が未確認。
- 次: T05としてループ・最大値の教材例と実行トレースを追加し、実行制御と可視化を拡張。その後初級28講を執筆・レビューし、公開数を検査済み分だけ増やす。

### 2026-12-09 — T11 初級28講と章末確認
- 変更ファイル: `src/data/information-programming/lesson-content.ts`、`questions.ts`、`chapter-questions.ts`、`course.ts`、`types.ts`、`src/app/learn/information/programming/`、`scripts/verify-information-programming.mjs`。
- 初級B01～B28すべてに本文・実行例・予測/変更課題・3問の確認問題と解説を用意。教材文は初学者向けに段階を分け、入力・分岐・ループ・配列の起点を明記。既存実行器で28例の出力と各yield行番号を検証。
- 初級4章それぞれに独立した4問の章末問題を追加し、章の最後の講に表示。例題コードとは分離した問題データとして保持。公開状態の講だけが入口・静的ルートに現れる。
- 検査: 専用検査成功（83講メタデータ、28講の例と84問、16章末問、ID/slug/前提グラフ/解答範囲）。旧擬似言語検査成功（14プリセット）。TypeScript・対象ESLint成功。
- 本番ビルド: `npm run build -- --webpack` 成功。Next.jsは155ページを生成し、B01～B28の静的ルートを含む。標準Turbopackビルドは既存CSSで失敗したためWebpack経路で検証。
- 未完了: 講座の実ブラウザ視覚確認はローカル画面接続がタイムアウトするため未確認。T05の最大値探索アルゴリズム例は未作成（B27は組込み関数の引数・戻り値に限定）。T07/T08の操作履歴・専用描画、I/A教材、I/A章末問題、総合10題は未完了。
- 次: ビルドで全B講の静的ルート生成を確認し、T05の最大値走査を含む中級I03の縦切りを追加。その後、実行履歴の巻き戻し・再生操作を実装。

### 2026-12-09 — T05 初級・中級の教材縦切り
- 変更ファイル: `src/data/information-programming/course.ts`、`lesson-content.ts`、`questions.ts`、`types.ts`、`src/app/learn/information/programming/LessonWorkbench.tsx`、入口`page.tsx`、`scripts/verify-information-programming.mjs`。
- 公式Q&Aと表記概要を再確認。基本表記に合わせて初級の実行例を英字変数名に統一し、添字を問題文指定で切り替えられるUIを追加。実際の公式問題の表記と教材ランタイムの表示・制御構文の差、問題冊子の個別指示優先を入口に記載。
- I03「最大値」を公開。先頭要素を初期候補にし、残りを比較する中級向け説明、負数・同値・1要素のケース、独立した確認問題3問を追加。配列リテラルは既存ランタイムが未対応だったため使用せず、既存の配列要素代入構文で実行可能にした。
- 検査: `npm run test:information-programming` 成功（83講、公開29講、全公開例・追加ケース・確認問題）。`npm run test:pseudo-lang` 成功（14プリセット＋境界検査）。`npx tsc --noEmit` 成功。対象ESLint成功。`git diff --check` 成功。
- ビルド: 標準権限では`.next`作成時にEPERMとなったため、作業フォルダ内キャッシュのみを削除して許可付きWebpackビルドを再実行。成功し156ページを静的生成、B01～B28とI03の静的ルートを確認。Browserslistデータが8か月古い警告はあるが依存更新はしていない。
- 未確認: ブラウザ画面の実操作（localhost接続が前回タイムアウト）。最大値以外の中級教材・章末問題は未作成。
- 次: T07のトレース履歴操作を追加。その後、中級教材を小さな単位で作成・内容レビューする。

### 2026-12-09 — T07 実行履歴操作とI04〜I08
- 変更ファイル: `LessonWorkbench.tsx`、`course.ts`、`lesson-content.ts`、`questions.ts`、`chapter-questions.ts`、`scripts/verify-information-programming.mjs`。
- 共通作業台に再生/一時停止、速度選択、次/前ステップ、先頭移動、履歴スライダーを追加。ランナーが出した最大200件のフレームを再利用し、巻き戻し中は既存履歴をたどる。変数・実行行・出力は同一フレームから表示。
- 中級I04〜I08（最小値、最大位置、値交換、度数集計、フラグ）を追加。各講に目的に沿った説明・実行例・変更課題・3問を用意し、前提関係とI-01章末5問を登録。初期化、同値、添字範囲の注意を本文へ含めた。
- 実行器検証で `values = [...]` が一部の式解析経路で非対応と判明。新規例題は既存の添字代入構文へ変更し、実際のランナーで再検証。実行器本体は変更していない。
- 検査: `npm run test:information-programming` 成功（83講、公開34講と実行例・問題）。`npm run test:pseudo-lang` 成功（14プリセット）。`npx tsc --noEmit` 成功。対象ESLint警告なし。`git diff --check` 成功。
- 本番ビルド: `npm run build -- --webpack` 成功。Next.js 16.2.4で161ページを生成し、公開34講の静的ルートを含む。Browserslistの古いデータ通知のみ。
- 未完了: `T08`は配列セルの更新表示を追加したが、グリッド/分岐/関数/時間軸の可視化専用部品が未実装。`T09`整列比較、`T12`中級残り21講と他章末問題、`T13`上級、`T14`総合演習、全教材の独立レビューと実画面確認。
- 次: 線形・二分探索の操作表示をレビューして本番ビルド後にコミット。その後、整列アルゴリズムの教材・計数検証へ進む。

### 2026-12-09 — I17〜I18探索と配列セル表示
- 変更ファイル: `src/app/learn/information/programming/LessonWorkbench.tsx`、`src/data/information-programming/course.ts`、`lesson-content.ts`、`questions.ts`、`passpica-spec/TASKS.md`。
- 変数スナップショットに含まれる配列を添字・値のセルで表示。実行器の実際の状態を使い、別実装のアルゴリズム可視化は行わない。
- 中級I17線形探索とI18二分探索を追加し、重複時の位置方針、未発見、整列済み入力の前提、候補範囲の更新を説明。確認問題各3問。線形探索の未発見と二分探索の先頭・範囲外も追加実行ケースで照合。
- 検査: `npm run test:information-programming` 成功（公開36講）。`npm run test:pseudo-lang` 成功（14プリセット）。`npx tsc --noEmit` 成功。対象ESLint成功（警告なし）。
- 本番ビルド: `npm run build -- --webpack` 成功。Next.jsが163ページを生成し、公開36講を含む静的ルートを確認。Browserslist古いデータ通知のみ。
- 未確認: 実ブラウザ画面。挿入ソート、整列比較、上級/総合教材は未作成。
- 次: 本変更の品質検査・ビルド後にコミットし、挿入ソートと整列比較へ進む。

### 2026-12-09 — I19〜I20ソート教材と計数検証
- 変更ファイル: `src/data/information-programming/course.ts`、`lesson-content.ts`、`questions.ts`、`chapter-questions.ts`、`scripts/verify-information-programming.mjs`。
- バブルソートと選択ソートを実行例付きで追加。比較・交換の定義を分け、未整列範囲・確定位置・選択ソートの同位置交換方針を説明。章末問題5問も追加。
- 検証器に、整列済み・逆順・重複の3入力を使う独立した比較/交換回数照合を追加し、既存擬似言語ランナーの出力とオラクルを比較。
- 検査: `npm run test:information-programming` 成功（公開38講と整列入力6件を含む）。旧ランナーの14プリセット検査成功。`npx tsc --noEmit`成功。全対象ESLint警告なし。`git diff --check`成功。
- 本番ビルド: `npm run build -- --webpack`成功。165ページを生成し、公開38講を含む静的ルートを確認。Browserslist古いデータ通知のみ。
- 未完了: I23〜I28と他の中級講、I-02/I-04の章末問題、上級27講、総合演習、独立内容レビュー、ブラウザ実画面。
- 次: 変更後テスト/型/Lint/本番ビルドの再確認とコミット。その後、計数指標とアルゴリズム比較へ進む。

### 2026-12-09 — I21〜I22挿入ソートと順序切替
- 変更ファイル: `src/data/information-programming/course.ts`、`lesson-content.ts`、`questions.ts`、`scripts/verify-information-programming.mjs`、`passpica-spec/TASKS.md`。
- 挿入ソートのkey退避、整列済み部分への挿入、右シフト回数と比較回数の区別を説明。昇順/降順講では隣接比較条件の切替をコードで示す。各3問を追加。
- 検証器でバブル/選択/挿入/順序切替を、整列済み・逆順・重複データ各3種でランナー実行と独立計算を照合。
- 検査: 追加後の`npm run test:information-programming`成功（公開40講、4種の整列処理の各3入力）。旧14プリセット回帰、型、対象ESLintは別々に実行し成功。`git diff --check`成功。
- 本番ビルド: `npm run build -- --webpack`成功。167ページを生成し、公開40講を含む静的ルートを確認。Browserslistの古いデータ通知のみ。
- 未完了: ソート計数の個別指標、I23〜I28、I-02/I-04章末、上級・総合、独立レビュー・実ブラウザ確認。
- 次: 今回のまとまりをコミット。その後、計数指標とアルゴリズム比較へ進む。

### 2026-12-09 — I23〜I24計数と探索比較
- 変更ファイル: `course.ts`、`lesson-content.ts`、`questions.ts`、`scripts/verify-information-programming.mjs`、`passpica-spec/TASKS.md`。
- 比較回数/交換回数を区別するI23、同じ整列済み入力で線形/二分探索の比較数と結果を並べるI24を追加。I-03章末問題5問をI24に表示する設定も有効化。
- 探索比較に先頭/範囲外、ソート4種に整列/逆順/重複を使うランナーと独立計算の照合を追加。I24の線形探索は一致時にwhile条件で停止し、二分探索との比較数が実際の早期停止を反映する。
- 検査: `npm run test:information-programming`成功（公開42講、章末I-03含む）。`npm run test:pseudo-lang`成功（14プリセット）。`npx tsc --noEmit`成功。対象ESLint警告なし。`git diff --check`成功。
- 本番ビルド: `npm run build -- --webpack`成功。169ページを生成、公開42講を含む静的ルートを確認。Browserslist古いデータ通知のみ。
- 未完了: 中級I01/I02/I09〜I16/I25〜I28、I-02/I-04章末、上級、総合、独立レビュー、画面確認。
- 次: 今回のまとまりをコミット。その後、中級残り教材に進む。

### 2026-12-09 — 中級I01〜I02/I09〜I16/I25〜I28
- 変更ファイル: `src/data/information-programming/types.ts`、`course.ts`、`lesson-content.ts`、`questions.ts`、`chapter-questions.ts`、`src/app/learn/information/programming/LessonWorkbench.tsx`、`scripts/verify-information-programming.mjs`。
- 合計/平均・条件付き集計、引数と戻り値、組込み関数、局所変数の読解、複数配列、二次元配列、逆順、文字列の重複、乱数、反復試行、待ち時間、在庫モデルを公開。各講3問、I-02/I-04章末各5問を追加。
- ランナーがユーザー定義関数を実行しないことを踏まえ、関数定義/スコープの例を`read-only`として表示し、実行UIを出さず未対応を明記。乱数の期待出力範囲を型に追加し、乱数教材は24回再実行して許容範囲を検査。
- 検査: `npm run test:information-programming`成功（公開56講。I10/I12の読解例と乱数範囲を含む）。`npm run test:pseudo-lang`成功（14プリセット）。`npx tsc --noEmit`成功。対象ESLint警告なし。`git diff --check`成功。
- 本番ビルド: `npm run build -- --webpack`成功。Next.jsが183ページを生成。I01〜I28を含む全静的ルートを確認。Browserslist古いデータ通知のみ。
- 中級の完了判定: `course.ts`のI01〜I28全件がpublished、教材検証で中級28講の説明・例（I10/I12は読解専用）・3問を確認。I-01〜I-04の章末問題を各5問、章末表示先を各章末講に設定し、参照整合性を検証。
- 未完了: 上級27講、総合10題、全教材の独立内容レビュー、ブラウザ確認。
- 次: 中級完了を節目コミットし、上級主要講と総合演習を作る。

### 2026-12-09 — 上級A01〜A17の教材作成
- 変更ファイル: `src/data/information-programming/course.ts`、`lesson-content.ts`、`questions.ts`、`chapter-questions.ts`、`passpica-spec/TASKS.md`。
- 上級A01〜A17を公開。多重ループ、複合条件、状態遷移、関数仕様の読解、空範囲、負数の整数除算、全探索、組合せ、順位同点、早期終了、効率、計算量、貪欲法、確率、モンテカルロ、待ち時間、資源割当を扱う。上級の方針に合わせ基礎説明を避け、境界・反例・前提を中心にした。
- A04のユーザー定義関数仕様とA12の計算量記述は読解専用と表示。A14/A15の乱数例は固定出力とせず、出力範囲を24回の再実行で検証。A-01〜A-03に章末問題を各5問設定。
- 検査: `npm run test:information-programming`成功（公開73講）。`npm run test:pseudo-lang`成功（14プリセット）。`npx tsc --noEmit`成功。全対象ESLint警告なし。`git diff --check`成功。
- 本番ビルド: `npm run build -- --webpack`成功。Next.jsが200ページを生成、上級A01〜A17を含む静的ルートを確認。Browserslist古いデータ通知のみ。
- 未完了: A18〜A27、A-04章末問題、総合演習10題、独立レビュー、ブラウザ画面確認。
- 次: A01〜A17を節目コミット。その後A18〜A27と総合演習を追加。

### 2026-12-09 — 上級A18〜A27・A-04章末問題
- 変更ファイル: `src/data/information-programming/course.ts`、`lesson-content.ts`、`questions.ts`、`chapter-questions.ts`、`passpica-spec/TASKS.md`。
- A18〜A27を公開し、上級全27講を揃えた。長文読解、表と二次元配列の対応、手書きトレース、空欄補充、境界値、誤りを反例で示す読解専用例、初見アルゴリズム、取引状態更新を独自例で扱う。各講3問とA-04章末5問を用意し、上級4章をすべて章末講へ接続。
- A21の最初の実行検査では、実行器が未初期化の二次元配列のセル代入を拒否することを検出。既存仕様に沿い、配列リテラルで初期化する形へ修正した。
- 検査: `npm run test:information-programming`成功（全83講公開、実行例・問題の整合）、`npm run test:pseudo-lang`成功（14プリセットと実行器境界）、`npx tsc --noEmit`成功（無出力・終了コード0）。
- 未完了: 総合演習10題、全講の独立レビュー、画面・スマホ・アクセシビリティ確認、本番ビルド、既存エディタ回帰。
- 次: 上級追加分と章末をコミット。総合演習と最終検証を継続。

### 2026-12-09 — 総合演習10題
- 変更ファイル: `src/data/information-programming/comprehensive.ts`、`src/app/learn/information/programming/ComprehensivePractice.tsx`、`src/app/learn/information/programming/practice/page.tsx`、講座一覧、`scripts/verify-information-programming.mjs`。
- 独自作成のP01〜P10を追加。各題に問題文、表、目安時間、実行可能な例、4問の解答・根拠を用意。提出前は正答と実行例を隠し、提出後に採点・解説・既存実行器による実行例を表示する。
- 乱数はランナーの範囲指定や固定シード注入ができないため、サイコロ問題は固定済み試行記録を使う再現可能な集計問題にした。仕様にない乱数APIをコード例へ書かない。
- 教材検査へP01〜P10の重複ID、各4〜6問、正答・解説、実行出力照合を追加。検査途中でP08の補充後残高の誤答を発見し、本文・正答を修正。
- 検査: `npm run test:information-programming`成功（83講と総合10題の全実行例・問題）、`npm run test:pseudo-lang`成功（14プリセット）、対象ESLint成功、`npx tsc --noEmit`成功、`git diff --check`成功。
- 未完了: 実ブラウザ画面とPC/スマホ・キーボード確認。ブラウザからlocalhostへの接続が拒否/タイムアウトし、目視確認は未実施。全教材の独立した第二者レビューも未実施。本番ビルド未実施。
- 次: 総合演習をコミット。最終ビルド、全体回帰、教材の解説・数値の独立再計算を行い、残課題を整理する。

### 2026-12-09 — 仕上げ、画面確認、全体検査
- 変更ファイル: 講座一覧/講義ページ、`LessonWorkbench.tsx`、`LessonCheck.tsx`、総合演習画面、総合問題データ、検証スクリプト。
- 既存の学習ページ（学習室、数学講座、擬似言語）に合わせ、白地・細い境界線・角のない操作部品に統一。装飾的な色面や大きな角丸を避け、情報の階層は既存講座の見出し・余白に揃えた。
- 総合演習を提出前の選択、提出後の採点・根拠・実行例表示に分離。別問題の提出状態が干渉しないことを状態管理で保証。
- 複数の確認問題/実行例を同一画面に置いた際の見出し・入力欄・履歴IDの重複を修正し、各部品の`useId`で関連付けた。
- 実画面で講座一覧、A21講義、総合演習を確認。表示幅1575pxで横方向の崩れなし。既存の開発ブラウザー拡張によるissue表示はアプリ内エラーと判定せず、別途本番ビルドで検証。
- 検査: `npm run test:all`成功（全105検証スクリプト）、`npx tsc --noEmit`成功、対象ESLint成功、`git diff --check`成功。本番ビルド成功し211ページを生成、83講の静的ルートと総合演習ルートを確認。Browserslistデータが古いという通知のみ。
- 未完了: T08の分岐/関数/時間軸の専用可視化、T09の比較実験UI、全教材の第二者レビュー、スマホ実機幅とキーボード操作確認。T15は任意機能。デプロイは実施していない。
- 次: 未完了項目を解消し、画面幅・キーボード操作と教材の第二者レビューを行ってから公開可否を判断する。
