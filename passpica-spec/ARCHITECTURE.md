# アーキテクチャ・管理設計

## 最優先：既存コード調査
エディタのルート、コンポーネント、構文解析器、実行器、デバッグ方式、入力・出力、添字設定、組込み関数、エラー、実行上限、テスト、依存、スタイル、ビルド方式を一覧化。変更前の代表コードと期待出力を回帰テストとして固定する。既存実装を優先し、二つ目のインタプリタや独立した擬似言語変換器は作らない。

## 責務の分離（概念パス）
```
programming/
  runtime/          # 既存ランタイム・必要最小限のアダプタ
  execution/        # 実行セッション、履歴、再生、制限
  components/       # コード、変数、出力、ナビゲーション
  visualizers/      # 配列、棒、グリッド、時間軸等の表示部品
  content/          # Markdown本文・教材定義・サンプル
  questions/        # 問題バンクと採点
  curriculum/       # コース、章、順序、前提関係
  progress/         # 端末内学習状態とバージョン移行
  tests/            # 実行・教材・UI・回帰
```
現行構成を優先して配置する。ディレクトリ移動は必要な場合のみ。巨大コンポーネント、実行状態の多重管理、教材ページごとの専用UIを避ける。逆に小さな固定データを無意味に多数のファイルへ分割しない。

## 教材データの論理スキーマ（TypeScript風・暫定）
```
Lesson = { id, slug, title, level, chapterId, topicId,
  goals: string[], prerequisites: string[], related: string[],
  estimatedMinutes: number, extension: boolean,
  articleRef: string, exampleIds: string[], questionIds: string[],
  variantIds?: string[], status: 'draft'|'reviewed'|'published' }
Example = { id, sourceRef, indexBase: 0|1, stdin: string[],
  visualizerId?: string, visualizationConfig?: object, testCaseIds: string[] }
Question = { id, topicIds, difficulty, kind, prompt, options?, answer,
  explanation, hints?, exampleId?, validationCases?, estimatedMinutes? }
Course = { id, title, chapters: { id, title, lessonIds, reviewQuestionIds }[] }
```
IDは永続化後に変更しない。本文はMarkdown優先、埋め込みは許可リスト化した宣言的ブロックで行う。任意JSを実行する教材は不要。例題は独立コードファイルまたは型付きデータ。問題はID参照し、同じ正答・解説を複製しない。JSON/TSの選択は既存ビルドと検査の容易さで決める。スキーマをCIで検証する。

## 実行の接続点
既存ランタイムから実行状態・実行行・スコープ・変数・出力・終了状態を取得する薄いアダプタを用意。実行結果を唯一の事実源とする。イベント/スナップショットの粒度と実行前後の意味を文書化する。
```
TraceFrame = { step, sourceLine, phase, variables, outputDelta,
  callStack?, status, error? }
```
配列参照が過去の履歴を後から変えないようコピーまたは不変データを使う。セッションのreset・step・run・pause・disposeを一元管理。古い実行の非同期結果が新しいセッションに反映されないよう世代IDなどで区別。停止・時間・ステップ・出力・履歴上限を設け、無限ループを安全に停止。必要なら既存方式に沿ってWorker等でUI停止を防ぐ。外部送信やevalによる任意JS実行を追加しない。

## 公開URL（暫定）
既存 `/learn/information/pseudo-lang` は維持。新入口は `/learn/information/programming` を候補とする。コース、講座、実験室、演習は安定したslugを持つ。URLパラメータでレベル指定可能にし、コード引き継ぎは既存の安全な方式があれば使用、なければ同一端末内の短期保存等を検討。長いコード・答案・個人情報をURLや解析へ送信しない。

## 保存と運用
端末内進捗はバージョン付きlocalStorage等で実装。未学習・学習中・完了を区別。完了は自己申告または問題達成など明示的な基準。進捗のリセット可。破損・保存拒否時も学習可能。データベース、認証、新規有料依存は導入しない。教材一覧・ナビ・サイトマップは可能なら単一の定義から生成する。
