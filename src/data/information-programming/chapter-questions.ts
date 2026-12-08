import type { AssessmentQuestion } from './types';

export const chapterQuestions: Record<string, AssessmentQuestion[]> = {
  'I-02': [
    { id: 'I-02-CQ1', prompt: '関数が返す値を何と呼びますか。', options: ['戻り値', '引数', '添字'], answerIndex: 0, explanation: '関数の処理後に呼び出し元へ返る値です。' },
    { id: 'I-02-CQ2', prompt: '同じ添字で対応する複数の配列を更新するときはどれが必要ですか。', options: ['関連配列を同じ位置で更新', '一方だけ並べ替え', '片方の要素数を0にする'], answerIndex: 0, explanation: '添字で結んだ値の関係を維持します。' },
    { id: 'I-02-CQ3', prompt: '行別合計を求める初期化位置はどこですか。', options: ['各行の列走査前', '列走査ごと', '全行の走査後'], answerIndex: 0, explanation: '各行で合計を分けるため、行が変わるたびに初期化します。' },
    { id: 'I-02-CQ4', prompt: '配列を逆順にする交換位置はどれですか。', options: ['左右の両端から', '同じ中央位置だけ', '左端だけ'], answerIndex: 0, explanation: '両端を交換して内側へ進みます。' },
    { id: 'I-02-CQ5', prompt: '重複文字を漏れなく調べるにはどれですか。', options: ['各位置と後続の位置を比べる', '最初と最後だけ比べる', '文字列を表示するだけ'], answerIndex: 0, explanation: '二重ループで異なる位置の組を一度ずつ調べます。' },
  ],
  'I-04': [
    { id: 'I-04-CQ1', prompt: 'このランナーの乱数関数が返す範囲はどれですか。', options: ['0以上1未満', '0未満1以下', '0以上1以下'], answerIndex: 0, explanation: '乱数関数の範囲は0を含み、1は含みません。' },
    { id: 'I-04-CQ2', prompt: '反復試行で成功回数が取りうる範囲はどれですか。', options: ['0から試行回数まで', '試行回数より大きい整数', '必ず成功確率と同じ'], answerIndex: 0, explanation: '全て失敗なら0、全て成功なら試行回数です。' },
    { id: 'I-04-CQ3', prompt: '待ち時間を求める式はどれですか。', options: ['開始時刻−到着時刻', '終了時刻+到着時刻', '到着時刻−開始時刻'], answerIndex: 0, explanation: '開始が到着より後なら、その差が待ち時間です。' },
    { id: 'I-04-CQ4', prompt: '状態を時系列で更新するモデルで順序が大切な理由はどれですか。', options: ['各処理後の状態が次に使われる', '変数名が変わる', '乱数が必ず一定になる'], answerIndex: 0, explanation: '前の状態と処理順が次の状態を決めます。' },
    { id: 'I-04-CQ5', prompt: '反復試行の観測割合と成功確率の関係はどれですか。', options: ['観測割合は試行ごとに変わる', '必ず完全一致', '試行回数だけで成功回数も固定'], answerIndex: 0, explanation: '有限回の標本結果は確率と一致するとは限りません。' },
  ],
  'I-03': [
    { id: 'I-03-CQ1', prompt: '二分探索が成立するための前提はどれですか。', options: ['配列が決めた順序に整列済み', '要素数が奇数', '重複値がない'], answerIndex: 0, explanation: '順序を使って候補の片側を捨てるため、整列が前提です。' },
    { id: 'I-03-CQ2', prompt: 'バブルソートの一巡後に末尾へ移る値はどれですか。', options: ['未整列範囲の最大値', '未整列範囲の最小値', '先頭の値'], answerIndex: 0, explanation: '隣接交換で大きい値が右へ移動します。' },
    { id: 'I-03-CQ3', prompt: '選択ソートで一巡中に記録するものはどれですか。', options: ['最小値の添字', '比較した値の合計', '配列の要素数'], answerIndex: 0, explanation: '未整列部分の最小値がある位置を記録して最後に交換します。' },
    { id: 'I-03-CQ4', prompt: '線形探索が二分探索より優先される場合があるのはどれですか。', options: ['未整列の配列を調べる', '整列済み配列で比較を減らす', '必ず一定回数で終える'], answerIndex: 0, explanation: '線形探索は整列を前提にしないため、未整列配列にも使えます。' },
    { id: 'I-03-CQ5', prompt: '4要素の単純な隣接比較ソートの比較回数はどれですか。', options: ['6回', '4回', '16回'], answerIndex: 0, explanation: '3+2+1回の比較で全ての隣接組を確認します。' },
  ],
  'I-01': [
    { id: 'I-01-CQ1', prompt: '最小値を探す候補を初期化する方法はどれですか。', options: ['配列の先頭要素', '0に固定', '要素数'], answerIndex: 0, explanation: '配列が正負どちらでも、配列中の値を初期候補にします。' },
    { id: 'I-01-CQ2', prompt: '同じ最大値の最初の位置を残す比較はどれですか。', options: ['>', '>=', '<'], answerIndex: 0, explanation: '同値では位置を更新しない > なら最初の位置が残ります。' },
    { id: 'I-01-CQ3', prompt: '二値の交換で上書きによる消失を防ぐものはどれですか。', options: ['一時変数', 'ループ条件', '度数配列'], answerIndex: 0, explanation: '上書き前の値を一時変数に保存します。' },
    { id: 'I-01-CQ4', prompt: '値2の出現回数を保存する度数配列の場所はどれですか。', options: ['添字2', '添字0だけ', '要素数の添字'], answerIndex: 0, explanation: '値を添字として対応させる設計では、値2の度数はcount[2]です。' },
    { id: 'I-01-CQ5', prompt: 'フラグを初期化する位置として適切なのはどこですか。', options: ['探索ループの前', '毎回ループ末尾', '出力の後だけ'], answerIndex: 0, explanation: '探索前に一度だけ未発見状態を設定し、ループ中の発見を保ちます。' },
  ],
  'B-01': [
    { id: 'B-01-CQ1', prompt: 'x=3、x=x+2、表示する(x)の順に実行すると表示は何ですか。', options: ['5', '2', '3'], answerIndex: 0, explanation: '最初に3を保存し、次に2を足して5へ更新してから表示します。' },
    { id: 'B-01-CQ2', prompt: '2 + 3 × 4 の値はどれですか。', options: ['14', '20', '24'], answerIndex: 0, explanation: '掛け算を先に行い、2+12=14です。' },
    { id: 'B-01-CQ3', prompt: '17を5で割るとき、商と余りの組はどれですか。', options: ['3と2', '2と3', '3と5'], answerIndex: 0, explanation: '5×3+2=17なので、商3、余り2です。' },
    { id: 'B-01-CQ4', prompt: '複数の入力命令があるとき、入力値を割り当てる順序はどれですか。', options: ['命令が読み取る順', '数の小さい順', '入力欄の末尾から'], answerIndex: 0, explanation: '実行中に入力命令へ到達した順に値を読み取ります。' },
  ],
  'B-02': [
    { id: 'B-02-CQ1', prompt: '点数60で 点数 >= 60 はどの結果ですか。', options: ['真', '偽'], answerIndex: 0, explanation: '以上には60ちょうどが含まれます。' },
    { id: 'B-02-CQ2', prompt: '点数75を80以上、次に60以上と調べると、先に成立するのはどれですか。', options: ['60以上', '80以上', 'どちらも成立しない'], answerIndex: 0, explanation: '75は最初の条件を満たさず、次の条件を満たします。' },
    { id: 'B-02-CQ3', prompt: 'AかつBが真となるのはどのときですか。', options: ['AとBが両方真', '少なくとも一方が真', '両方偽'], answerIndex: 0, explanation: 'ANDは両方の条件が真の場合だけ真です。' },
    { id: 'B-02-CQ4', prompt: '外側の分岐条件が偽なら、内側の条件は通常どうなりますか。', options: ['実行されない', '必ず実行される', '先に評価される'], answerIndex: 0, explanation: '外側のブロックへ入らないため、内側の処理も実行されません。' },
  ],
  'B-03': [
    { id: 'B-03-CQ1', prompt: '1から4までを足す合計の途中値はどれですか。', options: ['1、3、6、10', '1、2、3、4', '4、7、9、10'], answerIndex: 0, explanation: '各回で前の合計に1、2、3、4を加えます。' },
    { id: 'B-03-CQ2', prompt: '外側が2回、内側が3回の二重ループ本体は何回実行されますか。', options: ['6回', '5回', '3回'], answerIndex: 0, explanation: '外側の各回で内側が3回なので2×3=6回です。' },
    { id: 'B-03-CQ3', prompt: 'x<3の間xを1ずつ増やす処理が終わるのはいつですか。', options: ['xが3になった後の判定', 'xが1になったとき', '条件を調べずにすぐ'], answerIndex: 0, explanation: 'xが3になると、次の判定でx<3が偽になって終了します。' },
    { id: 'B-03-CQ4', prompt: '繰り返しのたびに偶数だけ処理するには、どこへ条件を置きますか。', options: ['繰り返しの内側', '繰り返しの前だけ', 'プログラムの最後'], answerIndex: 0, explanation: '各回の値を調べるため、条件分岐を繰り返しの内側に置きます。' },
  ],
  'B-04': [
    { id: 'B-04-CQ1', prompt: '0始まりで3要素の配列の添字範囲はどれですか。', options: ['0〜2', '1〜3', '0〜3'], answerIndex: 0, explanation: '先頭が0なので最後の添字は要素数−1の2です。' },
    { id: 'B-04-CQ2', prompt: '0始まりの表[1][0]が示す位置はどれですか。', options: ['2行目の1列目', '1行目の2列目', '2行目の2列目'], answerIndex: 0, explanation: '一つ目の添字が行、二つ目が列で、どちらも0始まりです。' },
    { id: 'B-04-CQ3', prompt: '最大値関数へ渡す値を何と呼びますか。', options: ['引数', '戻り値', '添字'], answerIndex: 0, explanation: '関数を呼ぶときに渡す値が引数です。' },
    { id: 'B-04-CQ4', prompt: '処理を繰り返す基本構造はどれですか。', options: ['反復', '順次', '入力'], answerIndex: 0, explanation: '反復は同じ処理を回数や条件に従って繰り返す構造です。' },
  ],
};

export const chapterEndLessonIds: Record<string, string> = {
  'I-02': 'I16',
  'I-04': 'I28',
  'I-03': 'I24',
  'I-01': 'I08',
  'B-01': 'B08',
  'B-02': 'B15',
  'B-03': 'B21',
  'B-04': 'B28',
};
