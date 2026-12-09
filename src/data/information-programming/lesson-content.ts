import type { PublishedLessonContent } from './types';

export const lessonContents: PublishedLessonContent[] = [
  {
    lessonId: 'B01',
    exampleId: 'B01-EX1',
    sections: [
      { heading: 'プログラムは命令の列', paragraphs: ['プログラムは、コンピュータにしてほしいことを順に書いたものです。上から1行ずつ実行し、表示する命令に出会うと、その内容が結果に加わります。', '共通テストの例では、変数名は英字で始まり、添字は指定がなければ0から数えます。この教材の例もその基本に合わせています。実行器のため制御ブロックなどの表示は一部異なるので、問題冊子に独自の約束があればそちらを優先します。'] },
      { heading: '実行前に予測する', paragraphs: ['次の例は、メッセージを2回表示します。実行前に、表示順と行ごとの内容を声に出して予測してみましょう。', '初級では、まず命令を一つずつ追います。途中の値や結果を紙に書くと、読み違いを見つけやすくなります。'] },
    ],
    example: { code: '表示する("準備をします")\n表示する("記録を始めます")', input: '', expectedOutput: ['準備をします', '記録を始めます'], predictPrompt: '2行の命令はどの順番で実行され、何が表示されるでしょうか。', tryPrompt: '2行の間に「確認します」を表示する命令を加えて、実行結果を確かめましょう。', indexBase: 0 },
  },
  {
    lessonId: 'B02',
    exampleId: 'B02-EX1',
    sections: [
      { heading: '名前を付けて値を覚える', paragraphs: ['変数は、値を入れておく名前付きの場所です。たとえば `ninzu` という名前に 3 を入れると、後の命令で `ninzu` を使ってその値を取り出せます。', '変数名と値は別のものです。値を変えると、同じ変数名から新しい値が読めます。'] },
      { heading: '値の流れを追う', paragraphs: ['例ではninzu（人数）に3を入れ、次の行でその値を表示します。実行中の変数欄は、このプログラムが実際に持っている値を表示します。'] },
    ],
    example: { code: 'ninzu = 3\n表示する(ninzu)', input: '', expectedOutput: ['3'], predictPrompt: '表示する命令が読む値は、変数名でしょうか、それとも変数に入っている値でしょうか。', tryPrompt: '最初の値を5に変えて実行し、変数欄と表示結果の両方を確認しましょう。', indexBase: 0 },
  },
  {
    lessonId: 'B03',
    exampleId: 'B03-EX1',
    sections: [
      { heading: '代入では右辺を先に計算する', paragraphs: ['代入は、右側の式を計算し、その結果を左側の変数に保存する命令です。`nokori = 12 - 4` なら、まず 12 - 4 を計算し、その結果の 8 を `nokori` に入れます。', '等号は数学の等式と同じ読み方ではありません。この表記では、左側が保存先、右側が計算する式です。'] },
      { heading: '計算結果を確かめる', paragraphs: ['代入の後で変数を表示すると、計算した結果が保存されたことを確かめられます。例のnokoriは「残り」を表す変数名です。右辺に変数がある場合も、右辺を評価してから左辺を更新します。'] },
    ],
    example: { code: 'nokori = 12 - 4\n表示する(nokori)', input: '', expectedOutput: ['8'], predictPrompt: '変数「残り」に保存される値を、表示する前に計算してみましょう。', tryPrompt: '12を自分の好きな数に変え、右辺の計算と保存された値が一致するか確認しましょう。', indexBase: 0 },
  },
  {
    lessonId: 'B04',
    exampleId: 'B04-EX1',
    sections: [
      { heading: '今の値を使って更新する', paragraphs: ['tensu（点数）= tensu + 3 は数学の等式を解く式ではありません。右辺を先に計算し、その結果を同じ名前の変数へ入れ直す命令です。', '点数が4なら、右辺の4 + 3を計算して7を保存します。命令の前後で変数の値を書き分けると、更新の意味が見えます。'] },
      { heading: '更新後の値を確認する', paragraphs: ['例では1行目で4を入れ、2行目で3を足した値に更新し、3行目で表示します。実行行を進め、どの行で値が変わるか確認してください。'] },
    ],
    example: { code: 'tensu = 4\ntensu = tensu + 3\n表示する(tensu)', input: '', expectedOutput: ['7'], predictPrompt: '2行目を実行した直後、点数にはいくつが保存されますか。', tryPrompt: '加える数を変え、更新前と更新後の値を変数欄で比べてみましょう。', indexBase: 0 },
  },
  {
    lessonId: 'B05',
    exampleId: 'B05-EX1',
    sections: [
      { heading: '数値と文字列は型が違う', paragraphs: ['数値の5は計算に使う値です。引用符で囲んだ"5"は文字列で、数字の形をした文字として扱います。見た目が似ていても、役割が異なります。', '文字列を数値へ変換できるかは、問題文や実行環境の仕様を確認します。ここでは数値の加算と文字列の表示を分けて確かめます。'] },
      { heading: '値を一つずつ確かめる', paragraphs: ['kazu（数）には数値を、moji（文字）には文字列を入れます。3行目の加算ができるのは数値の変数です。変数欄の値と、表示された内容を照らし合わせましょう。'] },
    ],
    example: { code: 'kazu = 5\nmoji = "5"\n表示する(kazu + 1)\n表示する(moji)', input: '', expectedOutput: ['6', '5'], predictPrompt: '3行目の加算に使われるのは数と文字のどちらですか。4行目の表示も予測しましょう。', tryPrompt: '数を別の整数に変え、文字の値は変えずに実行結果を比べましょう。', indexBase: 0 },
  },
  {
    lessonId: 'B06',
    exampleId: 'B06-EX1',
    sections: [
      { heading: '計算には順序がある', paragraphs: ['括弧がなければ、掛け算・割り算を足し算・引き算より先に計算します。同じ優先順位の演算は、左から順に計算します。', '式を読むときは、先に行う演算を小さく囲むと整理できます。括弧は計算するまとまりを明示します。'] },
      { heading: '括弧の有無を比べる', paragraphs: ['最初の式は2 + (3 × 4)なので14です。次の式は(2 + 3) × 4なので20です。括弧の位置が変わると結果も変わることを実行して確かめます。'] },
    ],
    example: { code: 'saki_kakeru = 2 + 3 * 4\nsaki_tasu = (2 + 3) * 4\n表示する(saki_kakeru)\n表示する(saki_tasu)', input: '', expectedOutput: ['14', '20'], predictPrompt: '上の式と括弧付きの式をそれぞれ計算し、結果の違いを予測しましょう。', tryPrompt: '括弧の位置を変えた式を作り、手計算と実行結果を照合しましょう。', indexBase: 0 },
  },
  {
    lessonId: 'B07',
    exampleId: 'B07-EX1',
    sections: [
      { heading: '商と余りを分ける', paragraphs: ['17を5で割ると、5が3回入り、2が余ります。整数除算の÷は商の3を、%は余りの2を求めます。', '商と余りは別の情報です。個数のまとまりと、最後に残る数のどちらを問われているか、問題文から見分けましょう。'] },
      { heading: '割り算の関係を確かめる', paragraphs: ['例ではsho（商）が3、amari（余り）が2です。割る数 × 商 + 余り = 割られる数なので、5 × 3 + 2 = 17となります。また、余りは0以上で割る数より小さくなります（正の整数どうしの割り算）。'] },
    ],
    example: { code: 'sho = 17 ÷ 5\namari = 17 % 5\n表示する(sho)\n表示する(amari)', input: '', expectedOutput: ['3', '2'], predictPrompt: '17 ÷ 5 の商と、17 % 5 の余りを別々に予測しましょう。', tryPrompt: '17と5を別の正の整数に変え、商×割る数+余りで元の数に戻るか確認します。', indexBase: 0 },
  },
  {
    lessonId: 'B08',
    exampleId: 'B08-EX1',
    sections: [
      { heading: '入力命令で値を受け取る', paragraphs: ['【整数を入力】は、実行時に与えられた入力を整数として読み取ります。入力が必要な命令に到達すると、入力欄の先頭から値を一つ受け取ります。', 'コメントは#から行末までの説明文で、実行されません。問題文に入力の個数や順番が指定されているときは、その順に与えます。'] },
      { heading: '入力から出力まで追う', paragraphs: ['この例では入力68をtensu（点数）に保存してから表示します。入力欄を変え、入力値が変数と表示結果へ反映されることを確かめましょう。'] },
    ],
    example: { code: 'tensu = 【整数を入力】\n# 入力した点数を表示する\n表示する(tensu)', input: '68', expectedOutput: ['68'], predictPrompt: '入力欄の値は、どの変数に保存されてから表示されますか。', tryPrompt: '入力欄を別の整数に変えて実行し、コメント行で値が変化しないことも確認しましょう。', indexBase: 0 },
  },
  {
    lessonId: 'B09',
    exampleId: 'B09-EX1',
    sections: [
      { heading: '条件は真か偽か', paragraphs: ['比較式は、二つの値を比べて条件が成立するかを調べます。結果は真または偽のどちらかです。等しいかは ==、等しくないかは !=、大小は <、<=、>、>= で表します。', '代入の = と、等しさを調べる == は役割が違います。式の場所と記号を読み分けましょう。'] },
      { heading: '等号の有無に注意する', paragraphs: ['xが5のとき、x >= 5 は真ですが、x > 5 は偽です。境目に一致する値を入れて、それぞれの条件を確かめます。'] },
    ],
    example: { code: 'x = 5\n表示する(x >= 5)\n表示する(x > 5)', input: '', expectedOutput: ['true', 'false'], predictPrompt: 'xは5です。以上と、より大きいの結果を別々に予測しましょう。', tryPrompt: 'xを4、5、6に変えて、二つの比較結果を並べましょう。', indexBase: 0 },
  },
  {
    lessonId: 'B10',
    exampleId: 'B10-EX1',
    sections: [
      { heading: '条件が真のときだけ進む', paragraphs: ['もし～ならばは、条件を調べ、真のときに限って内側の命令を実行します。条件が偽なら、内側を飛ばして次の行へ進みます。', '字下げされた行が条件に応じて実行される部分です。どの行が内側かを先に確認しましょう。'] },
      { heading: '条件と実行行を対応させる', paragraphs: ['例のkionは気温を表す変数です。気温が25以上なら「暑い」と表示します。実行行を一つずつ進め、条件判定の後で内側の命令が実行されるか見ます。'] },
    ],
    example: { code: 'kion = 27\nもし kion >= 25 ならば:\n｜  表示する("暑い")\n表示する("計測終了")', input: '', expectedOutput: ['暑い', '計測終了'], predictPrompt: '条件が真のとき、表示される2つの文の順序はどうなりますか。', tryPrompt: '気温を24に変え、条件内の命令だけが実行されなくなることを確かめましょう。', indexBase: 0 },
  },
  {
    lessonId: 'B11',
    exampleId: 'B11-EX1',
    sections: [
      { heading: '二つの経路を選ぶ', paragraphs: ['そうでなければは、直前のもしの条件が偽のときに実行されます。条件が真ならもし側、偽ならそうでなければ側の片方だけを選びます。', '両方のブロックが実行されるわけではありません。最後にブロックの外へ戻ります。'] },
      { heading: '真と偽を追う', paragraphs: ['例のnokoriは残り冊数です。nokoriが0なら「満席」、それ以外なら「空きあり」と表示します。0と正の値の両方で試し、選ばれる経路を比べます。'] },
    ],
    example: { code: 'nokori = 2\nもし nokori == 0 ならば:\n｜  表示する("満席")\nそうでなければ:\n｜  表示する("空きあり")', input: '', expectedOutput: ['空きあり'], predictPrompt: '残りが2なので、もしとそうでなければのどちらが実行されますか。', tryPrompt: '残りを0に変え、もう一方の経路だけが選ばれることを確かめましょう。', indexBase: 0 },
  },
  {
    lessonId: 'B12',
    exampleId: 'B12-EX1',
    sections: [
      { heading: '上から調べ、最初に合う経路へ', paragraphs: ['もし・そうでなくもし・そうでなければを並べると、条件は上から順に調べられます。最初に真になったブロックだけが実行され、残りの条件は調べません。', '境界が重なる条件では順番が結果を左右します。先に広すぎる条件を書いて後の条件が選ばれなくなっていないか確認します。'] },
      { heading: '条件を上から確かめる', paragraphs: ['点数が80以上ならA、60以上ならB、それ以外ならCです。点数75では最初の条件は偽、次の条件が真となります。'] },
    ],
    example: { code: 'tensu = 75\nもし tensu >= 80 ならば:\n｜  表示する("A")\nそうでなくもし tensu >= 60 ならば:\n｜  表示する("B")\nそうでなければ:\n｜  表示する("C")', input: '', expectedOutput: ['B'], predictPrompt: '75は80以上ではありません。次にどの条件を調べるでしょうか。', tryPrompt: '点数を80、60、59に変え、境目ごとに選ばれる結果を確かめましょう。', indexBase: 0 },
  },
  {
    lessonId: 'B13',
    exampleId: 'B13-EX1',
    sections: [
      { heading: '条件を組み合わせる', paragraphs: ['かつ（AND）は左右の条件が両方真のとき真です。または（OR）は少なくとも片方が真なら真です。でない（NOT）は真偽を反転します。', '問題文の「両方」「少なくとも一方」「～ではない」を、それぞれ対応する論理演算に置き換えます。'] },
      { heading: '表で一つずつ評価する', paragraphs: ['例のkaiinは会員かどうか、nokoriは残り冊数を表します。両方の値を一つずつ条件に当てはめ、最後に全体の結果を決めます。'] },
    ],
    example: { code: 'kaiin = 1\nnokori = 2\nもし kaiin == 1 かつ nokori > 0 ならば:\n｜  表示する("貸し出せます")\nそうでなければ:\n｜  表示する("貸し出せません")', input: '', expectedOutput: ['貸し出せます'], predictPrompt: '条件を二つに分け、それぞれ真か偽かを先に予測しましょう。', tryPrompt: '会員または残り冊数の値を変えて、ANDでは両方の条件が必要なことを確認しましょう。', indexBase: 0 },
  },
  {
    lessonId: 'B14',
    exampleId: 'B14-EX1',
    sections: [
      { heading: '境界の値を試す', paragraphs: ['「60点以上」と「60点より大きい」は、60点の扱いが異なります。以上には境界と同じ値が含まれますが、より大きいには含まれません。', '条件の誤りを見つけるには、一般的な値だけでなく、境界値とそのすぐ隣の値を試します。'] },
      { heading: '通過条件を読み取る', paragraphs: ['例は60点以上を合格とします。59、60、61を順に入れ、結果が条件の説明と一致するかを確認します。'] },
    ],
    example: { code: 'tensu = 60\nもし tensu >= 60 ならば:\n｜  表示する("合格")\nそうでなければ:\n｜  表示する("不合格")', input: '', expectedOutput: ['合格'], predictPrompt: '点数が境界値の60ちょうどの場合、どちらの結果になりますか。', tryPrompt: '59と61でも試し、条件を > に変えた場合との差も比べましょう。', indexBase: 0 },
  },
  {
    lessonId: 'B15',
    exampleId: 'B15-EX1',
    sections: [
      { heading: '条件の中に別の条件を置く', paragraphs: ['分岐の入れ子では、外側の条件を通過した後に内側の条件を調べます。外側が偽なら、内側の条件は実行されません。', '字下げの深さで、どの条件に属する命令かを見分けます。内側のブロックを読む前に外側の条件結果を決めましょう。'] },
      { heading: '外側から内側へ追う', paragraphs: ['例では会員である場合だけ残り冊数を調べます。会員でない人には、残り冊数に関わらず貸し出さない処理になります。'] },
    ],
    example: { code: 'kaiin = 1\nnokori = 0\nもし kaiin == 1 ならば:\n｜  もし nokori > 0 ならば:\n｜  ｜  表示する("貸し出せます")\n｜  そうでなければ:\n｜  ｜  表示する("予約できます")\nそうでなければ:\n｜  表示する("会員登録が必要です")', input: '', expectedOutput: ['予約できます'], predictPrompt: '外側の条件と内側の条件を別々に評価し、実行される表示を予測しましょう。', tryPrompt: '会員を0、残り冊数を2に変え、外側が偽なら内側を調べないことを確認しましょう。', indexBase: 0 },
  },
  {
    lessonId: 'B16', exampleId: 'B16-EX1',
    sections: [
      { heading: '決めた回数だけ繰り返す', paragraphs: ['回数指定の繰り返しは、開始値から終了値まで変数を変えながら同じ処理を繰り返します。1から3まで1ずつ増やす場合、繰り返しの変数は1、2、3の順に値を取ります。', '繰り返す命令は3回実行されます。最初の値・最後の値・刻みを表に書き、境界を含むか確かめます。'] },
      { heading: '変数と処理回数を数える', paragraphs: ['例ではiの値を表示する命令が各回に一度実行されます。トレース欄で行を進め、iが変わるタイミングと表示結果を対応させましょう。'] },
    ],
    example: { code: 'i を 1 から 3 まで 1 ずつ増やしながら繰り返す:\n｜  表示する(i)', input: '', expectedOutput: ['1', '2', '3'], predictPrompt: '表示命令が実行される回数と、表示されるiの値を予測しましょう。', tryPrompt: '終了値を4に変えて、何回実行されるか数えましょう。', indexBase: 0 },
  },
  {
    lessonId: 'B17', exampleId: 'B17-EX1',
    sections: [
      { heading: '開始・終了・刻みを読む', paragraphs: ['増える繰り返しでは、各回の値に刻みを足します。減る繰り返しでは刻み分だけ小さくなります。開始値から終了値に到達するまでの値を順に並べます。', '終了値を飛び越すときは、その値を実行するかを問題文と繰り返しの表記で確かめます。'] },
      { heading: '減少する値を追う', paragraphs: ['例は5から1まで1ずつ減らすため、値は5、4、3、2、1です。数直線に並べて、刻みと実行回数を確認します。'] },
    ],
    example: { code: 'nokori を 5 から 1 まで 1 ずつ減らしながら繰り返す:\n｜  表示する(nokori)', input: '', expectedOutput: ['5', '4', '3', '2', '1'], predictPrompt: '残りが取る値を大きい順に列挙し、表示回数を予測しましょう。', tryPrompt: '刻みを2に変え、実行される値と終了条件を確認しましょう。', indexBase: 0 },
  },
  {
    lessonId: 'B18', exampleId: 'B18-EX1',
    sections: [
      { heading: '条件が真の間だけ繰り返す', paragraphs: ['条件指定の繰り返しは、条件を先に判定し、真の間はブロックを実行します。各回で条件に関係する値が変わるかを確認します。', '終了するには、どこかの処理で条件が偽にならなければなりません。値が変わらないと同じ処理を繰り返し続けることがあります。'] },
      { heading: '終了する回を確かめる', paragraphs: ['例ではxが3未満の間、1ずつ増やして表示します。3になった次の判定で条件が偽になり、繰り返しを終えます。'] },
    ],
    example: { code: 'x = 0\nx < 3 の間繰り返す:\n｜  表示する(x)\n｜  x = x + 1', input: '', expectedOutput: ['0', '1', '2'], predictPrompt: '終了条件が偽になるのは、xがどの値になったときでしょうか。', tryPrompt: '初期値や条件を一つずつ変え、終了までの回数を予測してから実行しましょう。', indexBase: 0 },
  },
  {
    lessonId: 'B19', exampleId: 'B19-EX1',
    sections: [
      { heading: '合計を少しずつ作る', paragraphs: ['1から4までの和は1+2+3+4です。プログラムでは合計を0で始め、繰り返しのたびに現在の値を足します。', 'Σの範囲と繰り返しの開始・終了を対応させます。合計変数を0に初期化する場所が、繰り返しの外にあることも確かめます。'] },
      { heading: '途中の合計を記録する', paragraphs: ['例では各回のiを合計へ足してから表示します。途中の値は1、3、6、10となり、最後の10が求める和です。'] },
    ],
    example: { code: 'goukei = 0\ni を 1 から 4 まで 1 ずつ増やしながら繰り返す:\n｜  goukei = goukei + i\n｜  表示する(goukei)', input: '', expectedOutput: ['1', '3', '6', '10'], predictPrompt: '各回で合計がどう変わるか、1回目から順に予測しましょう。', tryPrompt: '終了値を5に変え、最後の合計が一つ前の合計に5を足した値になるか確認します。', indexBase: 0 },
  },
  {
    lessonId: 'B20', exampleId: 'B20-EX1',
    sections: [
      { heading: '繰り返しの中で条件を調べる', paragraphs: ['繰り返しと分岐を組み合わせると、各回で条件を判定して、当てはまるときだけ処理できます。条件判定は繰り返しのたびに行われます。', '条件が常に偽でも繰り返し自体は続きます。繰り返しの終了条件と、内側の分岐条件を別々に追いましょう。'] },
      { heading: '偶数だけを表示する', paragraphs: ['例は1から5を順に調べ、2で割った余りが0のときだけ表示します。iは毎回変化し、条件が真になる値は2と4です。'] },
    ],
    example: { code: 'i を 1 から 5 まで 1 ずつ増やしながら繰り返す:\n｜  もし i % 2 == 0 ならば:\n｜  ｜  表示する(i)', input: '', expectedOutput: ['2', '4'], predictPrompt: '1から5を順に見て、条件が真になる値を探しましょう。', tryPrompt: '条件を i % 2 == 1 に変えて、表示される値の違いを確かめましょう。', indexBase: 0 },
  },
  {
    lessonId: 'B21', exampleId: 'B21-EX1',
    sections: [
      { heading: '外側一回につき内側を全部行う', paragraphs: ['二重ループでは、外側の1回分に対して内側の繰り返しを最後まで実行します。その後、外側の変数が進み、内側がまた最初から始まります。', '全体の回数は、外側の回数×内側の回数です。実行順は、外側と内側の値の組を表にすると整理できます。'] },
      { heading: '組を行ごとに並べる', paragraphs: ['例では外側が2回、内側が3回なので、表示は合計6回です。外側の値が1の間に内側を1、2、3と動かし、次に外側が2となります。'] },
    ],
    example: { code: 'i を 1 から 2 まで 1 ずつ増やしながら繰り返す:\n｜  j を 1 から 3 まで 1 ずつ増やしながら繰り返す:\n｜  ｜  表示する(i, j)', input: '', expectedOutput: ['11', '12', '13', '21', '22', '23'], predictPrompt: '実行される(i,j)の組を、外側のiごとに並べてみましょう。', tryPrompt: '内側の終了値を2に変え、合計の表示回数がどう変わるか予測します。', indexBase: 0 },
  },
  {
    lessonId: 'B22', exampleId: 'B22-EX1',
    sections: [
      { heading: '複数の値を並べて持つ', paragraphs: ['配列は、同じ種類の値を順番に並べて一つの名前で扱う入れ物です。例では3日分の来客数を来客という配列に保存します。', '配列の要素は位置で区別します。位置を指定して値を一つ取り出す方法は次の講で確認します。'] },
      { heading: '配列と一つの値を区別する', paragraphs: ['例のraikyakuは来客数をまとめた配列です。各要素は個々の数値です。配列名だけを表示する場合の見え方は環境により異なるため、位置を指定して一つの値を取り出します。'] },
    ],
    example: { code: 'raikyaku = [10, 20, 30]\n表示する(raikyaku[0])', input: '', expectedOutput: ['10'], predictPrompt: '配列の中に並んでいる値と、指定して表示する値を予測しましょう。', tryPrompt: '3つの値を変更し、同じ添字に対応する要素が変わることを見ます。', indexBase: 0 },
  },
  {
    lessonId: 'B23', exampleId: 'B23-EX1',
    sections: [
      { heading: '添字は位置を示す番号', paragraphs: ['配列の添字は、どの位置の要素を使うかを示します。添字が0から始まる表記では、先頭が0、次が1です。1から始まる表記では先頭が1です。', '問題ごとに添字の起点を確かめます。見た目で決めず、問題文の配列例や明示された約束を使います。'] },
      { heading: '同じ配列を別の起点で読む', paragraphs: ['この実行例は1始まりの設定で動きます。変数atai（値）の添字1が先頭の10を指します。0始まりの設定では先頭の添字が0になるため、コードをそのまま混在させないようにします。'] },
    ],
    example: { code: 'atai = [10, 20, 30]\n表示する(atai[1])', input: '', expectedOutput: ['10'], predictPrompt: 'この例は1始まりです。添字1が指す値を予測しましょう。', tryPrompt: '実行環境の配列起点を0に切り替え、同じ添字が指す位置の違いを確かめましょう。', indexBase: 1 },
  },
  {
    lessonId: 'B24', exampleId: 'B24-EX1',
    sections: [
      { heading: '指定した位置を取り出し、更新する', paragraphs: ['配列の値を読むときは、配列名と添字を指定します。配列の一要素へ代入すると、その位置の値だけを更新します。', '添字を間違えると別の要素が変わります。更新前の配列を紙に書き、代入先の位置を確認しましょう。'] },
      { heading: '更新した位置を確かめる', paragraphs: ['例は0始まりで、添字1の値だけを99に変えます。表示する添字を変えると、他の位置の値がそのままであることも確認できます。'] },
    ],
    example: { code: 'atai = [10, 20, 30]\natai[1] = 99\n表示する(atai[1])', input: '', expectedOutput: ['99'], predictPrompt: '更新されるのは配列の何番目の位置ですか。起点にも注意しましょう。', tryPrompt: '添字0と2を順番に更新し、選んだ場所だけが変わるか確認します。', indexBase: 0 },
  },
  {
    lessonId: 'B25', exampleId: 'B25-EX1',
    sections: [
      { heading: '配列の各位置を順に調べる', paragraphs: ['配列のすべての値を処理するには、添字を先頭から最後まで変える繰り返しを使います。0始まりなら、添字は0から要素数−1までです。', '最後の添字は要素数そのものではなく、要素数−1です。配列の範囲を越えないよう、開始値と終了値を確認します。'] },
      { heading: '添字と出力を対応させる', paragraphs: ['例では要素数が3なので、添字0、1、2を一度ずつ使います。それぞれの添字で配列の値を取り出して表示します。'] },
    ],
    example: { code: 'atai = [4, 7, 9]\ni を 0 から 要素数(atai) - 1 まで 1 ずつ増やしながら繰り返す:\n｜  表示する(atai[i])', input: '', expectedOutput: ['4', '7', '9'], predictPrompt: '繰り返し変数が取りうる添字と、その位置の値を予測しましょう。', tryPrompt: '配列の要素を一つ増やし、要素数と最終添字がどう変わるか確認します。', indexBase: 0 },
  },
  {
    lessonId: 'B26', exampleId: 'B26-EX1',
    sections: [
      { heading: '行と列で位置を表す', paragraphs: ['二次元配列は、行と列の位置を使って値を並べた表のようなデータです。先に行の添字、次に列の添字を指定します。', '添字の順番を逆にすると、別の値を読むことがあります。問題に示された表と、コードの添字の順を対応させます。'] },
      { heading: '表の一つのマスを読む', paragraphs: ['例ではdata（表）に2行2列のデータを0始まりで保存します。data[1][0]は2行目の1列目なので3です。'] },
    ],
    example: { code: 'data = [[1, 2], [3, 4]]\n表示する(data[1][0])', input: '', expectedOutput: ['3'], predictPrompt: '外側の添字と内側の添字が、それぞれ行と列のどちらかを確認しましょう。', tryPrompt: '表[0][1]など別の位置を表示し、行・列の移動を見比べます。', indexBase: 0 },
  },
  {
    lessonId: 'B27', exampleId: 'B27-EX1',
    sections: [
      { heading: '引数を受け取り、結果を返す', paragraphs: ['関数は、まとまった処理に名前を付けて呼び出す仕組みです。呼び出すときに渡す値を引数、処理後に呼び出し元へ返す値を戻り値といいます。', '問題中で関数の仕様が与えられたら、まず引数と戻り値の意味・範囲を確認します。名前だけで処理内容を決めつけず、定義に従います。'] },
      { heading: '戻り値を変数で受け取る', paragraphs: ['例の最大値関数は4と9を引数として受け取り、大きい方の9を返します。その戻り値を最大という変数に保存して表示します。'] },
    ],
    example: { code: 'saidai = 最大値(4, 9)\n表示する(saidai)', input: '', expectedOutput: ['9'], predictPrompt: '関数に渡す二つの引数と、最大値関数が返す値を予測しましょう。', tryPrompt: '引数を変えて実行し、戻り値が代入先の変数に保存されることを確かめます。', indexBase: 0 },
  },
  {
    lessonId: 'B28', exampleId: 'B28-EX1',
    sections: [
      { heading: '三つの基本構造を図にする', paragraphs: ['順次は命令を上から順に実行する流れ、分岐は条件で進む道を選ぶ流れ、反復は同じ処理を繰り返す流れです。フローチャートでは処理を四角、条件をひし形で表すのが一般的です。', '図からコードを読むときは、矢印の順に処理を追い、条件の分かれ道と戻り矢印を確認します。'] },
      { heading: 'コードのブロックと対応させる', paragraphs: ['例は順次の代入から始まり、もしによる分岐を通り、その後に繰り返しへ進みます。実行行を進めて、コード上の字下げと流れ図の各経路を対応させましょう。'] },
    ],
    example: { code: 'goukei = 0\nもし goukei == 0 ならば:\n｜  goukei = goukei + 1\ni を 1 から 2 まで 1 ずつ増やしながら繰り返す:\n｜  goukei = goukei + i\n表示する(goukei)', input: '', expectedOutput: ['4'], predictPrompt: '順次・分岐・反復がどの行に当たるかを見つけ、最後の合計を予測しましょう。', tryPrompt: '分岐条件を偽にした場合の実行経路と合計を追い直します。', indexBase: 0 },
  },
  {
    lessonId: 'I01', exampleId: 'I01-EX1',
    sections: [
      { heading: '合計は0から積み上げる', paragraphs: ['合計は、まだ何も足していない状態を0にし、配列の各要素を順に加えます。配列の要素数を分母にすれば平均を計算できます。', '平均では、合計と件数を混同しないようにします。配列の長さが変わる場合も、分母を固定値にせず要素数から求めます。'] },
      { heading: '途中の合計を追う', paragraphs: ['例では合計が3、8、12、16と変化します。4要素なので平均は16÷4=4です。整数除算を使うため、割り切れるデータを用いています。'] },
    ],
    example: { code: 'values[0] = 3\nvalues[1] = 5\nvalues[2] = 4\nvalues[3] = 4\ntotal = 0\ni を 0 から 要素数(values) - 1 まで 1 ずつ増やしながら繰り返す:\n｜  total = total + values[i]\naverage = total ÷ 要素数(values)\n表示する(total)\n表示する(average)', input: '', expectedOutput: ['16', '4'], predictPrompt: '各回の合計と最後に割る件数を計算しましょう。', tryPrompt: '値の個数を増減し、分母が要素数に追従することを確認します。', indexBase: 0 },
  },
  {
    lessonId: 'I02', exampleId: 'I02-EX1',
    sections: [
      { heading: '条件に合う値だけ合計する', paragraphs: ['条件付き集計では、全体の合計ではなく条件を満たした要素だけを足します。平均も求めるなら、条件を満たした件数を別に数えます。', '合計だけを更新して件数を増やし忘れると、平均の分母が合いません。合計と件数を同じ条件分岐の中で更新します。'] },
      { heading: '該当がない場合も考える', paragraphs: ['条件に合う値がないと件数は0です。この例では平均を計算せず、合計と件数だけを表示します。平均を求める問題では、0で割らないための分岐が必要です。'] },
    ],
    example: { code: 'values[0] = 12\nvalues[1] = 18\nvalues[2] = 7\nvalues[3] = 15\nvalues[4] = 8\ntotal = 0\ncount = 0\ni を 0 から 要素数(values) - 1 まで 1 ずつ増やしながら繰り返す:\n｜  もし values[i] >= 10 ならば:\n｜  ｜  total = total + values[i]\n｜  ｜  count = count + 1\n表示する(total)\n表示する(count)', input: '', expectedOutput: ['45', '3'], predictPrompt: '10以上の値だけを足す合計と、該当する件数を予測しましょう。', tryPrompt: '条件を20以上に変え、該当数が0のとき平均を計算しない設計も考えます。', indexBase: 0 },
  },
  {
    lessonId: 'I09', exampleId: 'I09-EX1',
    sections: [
      { heading: '入力と戻り値を対応させる', paragraphs: ['関数へ渡す値を引数、処理の結果として呼び出し元へ返す値を戻り値といいます。問題で関数の仕様が示されたら、引数の意味と戻り値の範囲を確認します。', '関数名から処理を推測せず、与えられた仕様に従って値を追います。'] },
      { heading: '戻り値を変数へ保存する', paragraphs: ['例では最大値関数へ7と12を渡し、戻り値12をresultへ代入します。既存ランナーが実行できる組込み関数を使った例です。'] },
    ],
    example: { code: 'first_value = 7\nsecond_value = 12\nresult = 最大値(first_value, second_value)\n表示する(result)', input: '', expectedOutput: ['12'], predictPrompt: '二つの引数のどちらが戻り値となり、どこへ保存されるか予測します。', tryPrompt: '二つの引数を入れ替え、戻り値の意味が変わらないか確かめます。', indexBase: 0 },
  },
  {
    lessonId: 'I10', exampleId: 'I10-EX1',
    sections: [
      { heading: '問題文で与えられた関数仕様を読む', paragraphs: ['関数は名前、引数、処理、戻り値を持ちます。問題冊子に定義が載る場合は、その本文を読み、呼び出し時に引数の値がどこへ渡るか追います。', 'このページの擬似言語ランナーはユーザー定義関数の宣言・呼び出し構文を実行しません。公式表記を推測して実行可能と見せないため、下の仕様例は読解専用です。'] },
      { heading: '呼び出し元へ戻る順序', paragraphs: ['関数を呼ぶと、引数を使って関数の処理を行い、戻り値を呼び出し元へ返します。返った値を代入する行は、呼び出しが完了した後に実行されます。'] },
    ],
    example: { code: '問題で与えられた関数仕様\n関数名: 倍にする\n引数: x（整数）\n処理: x を 2 倍する\n戻り値: 計算した値\n\n呼び出し: 倍にする(5)\n戻り値: 10\n呼び出し元の代入: answer ← 10', input: '', expectedOutput: [], predictPrompt: '引数5が関数の中でどう使われ、呼び出し元へ何が返るか追います。', tryPrompt: '引数を8に変えたときの戻り値と、代入先に保存される値を書き出します。', indexBase: 0, executionMode: 'read-only', executionNotice: '関数定義の読み方を示す仕様例です。実行可能な擬似言語コードではなく、このランナーでは動かせません。', functionTrace: [{ call: '倍にする(5)', depth: 0, arguments: 'x = 5', localWork: '5 × 2', returnValue: '10' }] },
  },
  {
    lessonId: 'I11', exampleId: 'I11-EX1',
    sections: [
      { heading: '組込み関数の仕様も確認する', paragraphs: ['組込み関数は実行環境にあらかじめ用意されています。関数名だけでなく、引数の個数・型と戻り値の意味を確かめます。', '共通テストの問題に独自の関数仕様が書かれている場合は、組込み関数の一般的な動作より問題の説明が優先です。'] },
      { heading: '引数の数と戻り値を追う', paragraphs: ['例では要素数が3、最大値が9です。いずれも実際にサポートされているランナーの関数で確かめられます。'] },
    ],
    example: { code: 'values[0] = 4\nvalues[1] = 9\nvalues[2] = 2\nlength = 要素数(values)\nmaximum = 最大値(values[0], values[1], values[2])\n表示する(length)\n表示する(maximum)', input: '', expectedOutput: ['3', '9'], predictPrompt: '各関数が受け取る値と返す結果を予測します。', tryPrompt: '値の個数を変え、要素数と最大値が別の情報であることを確認します。', indexBase: 0 },
  },
  {
    lessonId: 'I12', exampleId: 'I12-EX1',
    sections: [
      { heading: '関数内の名前と呼び出し元の名前', paragraphs: ['関数の局所変数は、その関数の処理の中で使う名前です。呼び出し元に同じ綴りの変数があっても、関数仕様が共有を示さない限り別の値として追います。', 'このランナーはユーザー定義関数や局所スコープを実行しません。関数内外の変数の対応は、問題で与えられた仕様に従って読解します。'] },
      { heading: '呼び出し前後を表にする', paragraphs: ['呼び出し元の値、引数として渡す値、関数内の計算、戻り値を列に分けます。どの名前がどの範囲で有効かを混ぜずに記録します。'] },
    ],
    example: { code: '呼び出し元の変数 total: 20\n関数の引数 amount: 5\n関数内の局所変数 result: amount × 2 = 10\n関数の戻り値: result = 10\n呼び出し元で受け取った後の total: 20\n呼び出し元で受け取った値: answer = 10', input: '', expectedOutput: [], predictPrompt: '関数の呼び出し前後で、どの変数が変わり、どの変数が変わらないか整理します。', tryPrompt: '引数を7に変えたとき、局所変数と戻り値だけを更新して表を完成させます。', indexBase: 0, executionMode: 'read-only', executionNotice: '局所変数の対応表です。関数スコープを含むコードではなく、このランナーでは動かせません。' },
  },
  {
    lessonId: 'I13', exampleId: 'I13-EX1',
    sections: [
      { heading: '同じ添字で対応する値を読む', paragraphs: ['複数の配列に同じ添字の値を保存すると、位置ごとに関連する情報を対応させられます。片方だけ並べ替えると、値どうしの対応が崩れます。', 'この例では科目と点数を別配列にし、同じ位置の組を読みます。'] },
      { heading: '更新時は組として考える', paragraphs: ['一人の記録を交換・移動するときは、関連する全配列を同じ添字操作で更新します。変更後も氏名と点数の組が正しいか確認します。'] },
    ],
    example: { code: 'subjects[0] = 1\nsubjects[1] = 2\nscores[0] = 78\nscores[1] = 91\ni = 1\n表示する(subjects[i])\n表示する(scores[i])', input: '', expectedOutput: ['2', '91'], predictPrompt: '同じ添字1から取り出される科目番号と点数を予測します。', tryPrompt: '一方の配列だけ添字を変えたとき、対応がどう崩れるか確かめます。', indexBase: 0 },
  },
  {
    lessonId: 'I14', exampleId: 'I14-EX1',
    sections: [
      { heading: '二つの添字で行と列を示す', paragraphs: ['二次元配列は行と列の位置を二つの添字で指定します。外側と内側の繰り返しを分けると、各セルを一度ずつ走査できます。', '行ごとの合計は、外側の行を一つ決め、その内側で列を合計します。'] },
      { heading: '行別の合計を出す', paragraphs: ['例の表は2行3列です。行が変わるたびにrow_totalを0へ戻し、内側ループでその行の値を加えます。初期化を外側ループの前に置くと行をまたいだ累計になります。'] },
    ],
    example: { code: 'grid = [[2, 3, 4], [5, 1, 6]]\nr を 0 から 1 まで 1 ずつ増やしながら繰り返す:\n｜  row_total = 0\n｜  c を 0 から 2 まで 1 ずつ増やしながら繰り返す:\n｜  ｜  row_total = row_total + grid[r][c]\n｜  表示する(row_total)', input: '', expectedOutput: ['9', '12'], predictPrompt: '行ごとに合計が初期化される位置と、二つの出力を予測しましょう。', tryPrompt: 'row_totalの初期化を外側ループより前に移し、累計との違いを見ます。', indexBase: 0 },
  },
  {
    lessonId: 'I15', exampleId: 'I15-EX1',
    sections: [
      { heading: '両端から内側へ向かって交換する', paragraphs: ['配列を逆順にするときは、左端と右端を交換し、添字を内側へ進めます。比較が中央へ達したら終了します。', '端から同じ方向へ値を移す方法では上書きが起きやすいため、交換用の一時変数で両方の値を保ちます。'] },
      { heading: '交換回数を数える', paragraphs: ['4要素なら必要な交換は2回です。中央の要素は相手がいないため交換しません。'] },
    ],
    example: { code: 'values[0] = 3\nvalues[1] = 8\nvalues[2] = 1\nvalues[3] = 6\nleft = 0\nright = 要素数(values) - 1\nleft < right の間繰り返す:\n｜  temp = values[left]\n｜  values[left] = values[right]\n｜  values[right] = temp\n｜  left = left + 1\n｜  right = right - 1\n表示する(values)', input: '', expectedOutput: ['6,1,8,3'], predictPrompt: '何回交換したら左右が中央で交差するか追いましょう。', tryPrompt: '要素数を奇数へ変えて中央の要素がどうなるか確かめます。', indexBase: 0 },
  },
  {
    lessonId: 'I16', exampleId: 'I16-EX1',
    sections: [
      { heading: '全ての組を比べて重複を探す', paragraphs: ['同じ値が複数あるか調べるには、各要素を後続の要素と比較します。外側の添字より後だけを調べれば、同じ組を二度比べずに済みます。', '文字列の添字は文字位置を示します。ランナーの例は文字を一つずつ取り出して等値判定します。'] },
      { heading: '空文字や1文字も考える', paragraphs: ['長さが0または1なら比較する組がなく、重複はありません。二重ループの範囲が空になるため、特別な比較を行わずfalseのままです。'] },
    ],
    example: { code: 'text = "level"\nhas_duplicate = false\ni を 0 から 要素数(text) - 2 まで 1 ずつ増やしながら繰り返す:\n｜  j を i + 1 から 要素数(text) - 1 まで 1 ずつ増やしながら繰り返す:\n｜  ｜  もし text[i] == text[j] ならば:\n｜  ｜  ｜  has_duplicate = true\n表示する(has_duplicate)', input: '', expectedOutput: ['true'], predictPrompt: '同じ文字の組が一つでもあるか判定しましょう。', tryPrompt: '文字列を"lamp"や1文字に変え、重複の有無と空範囲を確認します。', indexBase: 0 },
  },
  {
    lessonId: 'I03', exampleId: 'I03-EX1',
    sections: [
      { heading: '最大値は先頭から更新して求める', paragraphs: ['配列の先頭を暫定最大値にし、残りの要素を一つずつ比べます。より大きい値に出会ったときだけ候補を更新すれば、最後に残る値が最大値です。', '最大値を0で初期化すると、配列がすべて負数のときに誤ります。配列が空でない条件を確認し、先頭要素から始めます。'] },
      { heading: 'トレースで候補の変化を見る', paragraphs: ['例のvaluesは負数だけです。最初の-8を候補にし、次の-3で更新し、最後の-10ではそのままです。配列全体を一度走査し、比較結果が真のときだけmax_valueが変わります。'] },
    ],
    example: {
      code: 'values[0] = -8\nvalues[1] = -3\nvalues[2] = -10\nmax_value = values[0]\ni を 1 から 要素数(values) - 1 まで 1 ずつ増やしながら繰り返す:\n｜  もし values[i] > max_value ならば:\n｜  ｜  max_value = values[i]\n表示する(max_value)',
      input: '', expectedOutput: ['-3'], predictPrompt: '各回の比較後に暫定最大値がどう変わるかを追いましょう。', tryPrompt: '負数1個、同じ値だけ、降順の配列でも実行し、初期値や更新条件が正しいか確かめます。', indexBase: 0,
      testCases: [
        { code: 'values[0] = -7\nmax_value = values[0]\ni を 1 から 要素数(values) - 1 まで 1 ずつ増やしながら繰り返す:\n｜  もし values[i] > max_value ならば:\n｜  ｜  max_value = values[i]\n表示する(max_value)', input: '', expectedOutput: ['-7'], indexBase: 0 },
        { code: 'values[0] = 4\nvalues[1] = 4\nvalues[2] = 4\nmax_value = values[0]\ni を 1 から 要素数(values) - 1 まで 1 ずつ増やしながら繰り返す:\n｜  もし values[i] > max_value ならば:\n｜  ｜  max_value = values[i]\n表示する(max_value)', input: '', expectedOutput: ['4'], indexBase: 0 },
        { code: 'values[0] = 9\nvalues[1] = 5\nvalues[2] = 1\nmax_value = values[0]\ni を 1 から 要素数(values) - 1 まで 1 ずつ増やしながら繰り返す:\n｜  もし values[i] > max_value ならば:\n｜  ｜  max_value = values[i]\n表示する(max_value)', input: '', expectedOutput: ['9'], indexBase: 0 },
      ],
    },
  },
  {
    lessonId: 'I04', exampleId: 'I04-EX1',
    sections: [
      { heading: '最小値は比較の向きを反転する', paragraphs: ['配列が空でないことを前提に、先頭を暫定最小値にします。残りの値が候補より小さいときに更新します。', '最大値の例と変わるのは比較演算子です。全て正の値でも負の値でも、実データから初期候補を取るため正しく処理できます。'] },
      { heading: '各回の候補を記録する', paragraphs: ['例では8を候補にし、3で更新し、6では更新せず、-2で再び更新します。配列を最後まで調べた時点の候補が最小値です。'] },
    ],
    example: { code: 'values[0] = 8\nvalues[1] = 3\nvalues[2] = 6\nvalues[3] = -2\nmin_value = values[0]\ni を 1 から 要素数(values) - 1 まで 1 ずつ増やしながら繰り返す:\n｜  もし values[i] < min_value ならば:\n｜  ｜  min_value = values[i]\n表示する(min_value)', input: '', expectedOutput: ['-2'], predictPrompt: '比較のたびにmin_valueが更新されるか予測しましょう。', tryPrompt: '配列を全て正、全て負、同じ値に変え、初期値を0にする方法との違いを調べます。', indexBase: 0 },
  },
  {
    lessonId: 'I05', exampleId: 'I05-EX1',
    sections: [
      { heading: '値と位置を一緒に記録する', paragraphs: ['最大値そのものに加えて、その値がある添字も保存します。先頭を候補にする時点で、値と添字の両方を初期化します。', '新しい最大値を見つけたら、候補の値と位置を同じ分岐内で更新します。片方だけ更新すると、値と位置が対応しなくなります。'] },
      { heading: '同じ値が複数ある場合', paragraphs: ['比較に > を使うと、同じ値では添字を更新しないため最初の最大値の位置が残ります。最後の位置を求める仕様なら、問題文に応じて >= を使います。'] },
    ],
    example: { code: 'values[0] = 5\nvalues[1] = 9\nvalues[2] = 9\nvalues[3] = 2\nmax_value = values[0]\nmax_index = 0\ni を 1 から 要素数(values) - 1 まで 1 ずつ増やしながら繰り返す:\n｜  もし values[i] > max_value ならば:\n｜  ｜  max_value = values[i]\n｜  ｜  max_index = i\n表示する(max_value)\n表示する(max_index)', input: '', expectedOutput: ['9', '1'], predictPrompt: '最大値と、その最初の位置として残る添字を予測しましょう。', tryPrompt: '比較を >= に変え、同じ最大値が続くとき位置がどう変わるか確かめます。', indexBase: 0 },
  },
  {
    lessonId: 'I06', exampleId: 'I06-EX1',
    sections: [
      { heading: '一時変数で値を退避する', paragraphs: ['二つの値を直接入れ替えると、先に代入した値で元の値が失われます。一時変数に片方を保存してから、もう片方を移します。', '入れ替え前がa=12、b=4なら、tempに12を保存し、aに4を入れ、bにtempの12を戻します。'] },
      { heading: '代入順を追う', paragraphs: ['一時変数を使う3つの代入は順番が決まっています。最初の退避を省いたり、最後にtempではなくaを代入したりすると、二つの元の値を保てません。'] },
    ],
    example: { code: 'values[0] = 12\nvalues[1] = 4\ntemp = values[0]\nvalues[0] = values[1]\nvalues[1] = temp\n表示する(values[0])\n表示する(values[1])', input: '', expectedOutput: ['4', '12'], predictPrompt: '一時変数がなければ値が失われる行はどれでしょうか。実行後の二要素も予測します。', tryPrompt: '初期値を同じ値にした場合と負数にした場合も交換後を確認します。', indexBase: 0 },
  },
  {
    lessonId: 'I07', exampleId: 'I07-EX1',
    sections: [
      { heading: '値を添字にして個数を数える', paragraphs: ['度数配列の添字を値、要素の中身をその値が現れた回数として使います。値の範囲が0〜3なら、度数配列の添字も0〜3を用意します。', '各値を読むたびに対応する度数を1増やします。数え始める前に、全ての度数を0にしておく必要があります。'] },
      { heading: '値の範囲と配列起点', paragraphs: ['この例のデータは0〜3の整数だけです。負数や範囲外の値を含む場合は、添字へそのまま使えないため、範囲確認やずらし方を別途決めます。'] },
    ],
    example: { code: 'values[0] = 1\nvalues[1] = 2\nvalues[2] = 1\nvalues[3] = 3\nvalues[4] = 2\nvalues[5] = 1\ncount[0] = 0\ncount[1] = 0\ncount[2] = 0\ncount[3] = 0\ni を 0 から 要素数(values) - 1 まで 1 ずつ増やしながら繰り返す:\n｜  count[values[i]] = count[values[i]] + 1\n表示する(count[1])\n表示する(count[2])\n表示する(count[3])', input: '', expectedOutput: ['3', '2', '1'], predictPrompt: '1、2、3がそれぞれ何回現れるか、配列更新後の度数を予測しましょう。', tryPrompt: '同じ値を複数追加し、対応する度数だけが増えることを確かめます。', indexBase: 0 },
  },
  {
    lessonId: 'I08', exampleId: 'I08-EX1',
    sections: [
      { heading: '見つかったかを状態として持つ', paragraphs: ['フラグは、条件を満たす値を見つけたかなど、状態を真偽値で記録する変数です。探索前にfalseにし、一致したらtrueに変えます。', 'ループの中で毎回falseに戻すと、見つけた状態が次の回で消えてしまいます。初期化は探索の前に一度だけ行います。'] },
      { heading: '見つかった位置を表示する', paragraphs: ['例は値7を見つけるたびに位置を保存するため、最後の一致位置が残ります。最後にflagがtrueなら位置を表示します。最後までfalseの場合はfound_indexが-1のままなので、未発見時の表示方法も確認しましょう。'] },
    ],
    example: { code: 'values[0] = 4\nvalues[1] = 7\nvalues[2] = 2\nvalues[3] = 7\nflag = false\nfound_index = -1\ni を 0 から 要素数(values) - 1 まで 1 ずつ増やしながら繰り返す:\n｜  もし values[i] == 7 ならば:\n｜  ｜  flag = true\n｜  ｜  found_index = i\nもし flag ならば:\n｜  表示する(found_index)\nそうでなければ:\n｜  表示する("未発見")', input: '', expectedOutput: ['3'], predictPrompt: '重複する7を全て調べた後、flagとfound_indexに残る値を予測しましょう。', tryPrompt: '一致する値がない配列に変え、flagの初期値と未発見時の出力を確認します。', indexBase: 0 },
  },
  {
    lessonId: 'I17', exampleId: 'I17-EX1',
    sections: [
      { heading: '先頭から順番に一致を調べる', paragraphs: ['線形探索は、配列の先頭から一つずつ検索値と比べる方法です。配列が整列していなくても使えます。', 'この例は検索値と一致する最後の位置を保存します。最初の一致を返す問題なら、未発見の間だけ位置を記録するなど仕様に合わせます。'] },
      { heading: '未発見と添字を分けて扱う', paragraphs: ['found_indexを-1で初期化し、最後まで-1なら未発見と判断します。配列の値が負数でも誤解しにくいよう、要素の値ではなく位置を記録しています。'] },
    ],
    example: { code: 'values[0] = 4\nvalues[1] = 7\nvalues[2] = 2\nvalues[3] = 7\nfound_index = -1\ni を 0 から 要素数(values) - 1 まで 1 ずつ増やしながら繰り返す:\n｜  もし values[i] == 7 ならば:\n｜  ｜  found_index = i\nもし found_index == -1 ならば:\n｜  表示する("未発見")\nそうでなければ:\n｜  表示する(found_index)', input: '', expectedOutput: ['3'], predictPrompt: '一致を見つけても探索を続けるため、最後に残る位置を予測しましょう。', tryPrompt: '検索値を配列にない値、先頭だけにある値へ変えて結果を確かめます。', indexBase: 0,
      testCases: [
        { code: 'values[0] = 4\nvalues[1] = 7\nvalues[2] = 2\nvalues[3] = 7\nfound_index = -1\ni を 0 から 要素数(values) - 1 まで 1 ずつ増やしながら繰り返す:\n｜  もし values[i] == 7 ならば:\n｜  ｜  found_index = i\nもし found_index == -1 ならば:\n｜  表示する("未発見")\nそうでなければ:\n｜  表示する(found_index)', input: '', expectedOutput: ['3'], indexBase: 0 },
        { code: 'values[0] = 4\nvalues[1] = 7\nvalues[2] = 2\nvalues[3] = 7\nfound_index = -1\ni を 0 から 要素数(values) - 1 まで 1 ずつ増やしながら繰り返す:\n｜  もし values[i] == 4 ならば:\n｜  ｜  found_index = i\nもし found_index == -1 ならば:\n｜  表示する("未発見")\nそうでなければ:\n｜  表示する(found_index)', input: '', expectedOutput: ['0'], indexBase: 0 },
        { code: 'values[0] = 4\nvalues[1] = 7\nvalues[2] = 2\nvalues[3] = 7\nfound_index = -1\ni を 0 から 要素数(values) - 1 まで 1 ずつ増やしながら繰り返す:\n｜  もし values[i] == 9 ならば:\n｜  ｜  found_index = i\nもし found_index == -1 ならば:\n｜  表示する("未発見")\nそうでなければ:\n｜  表示する(found_index)', input: '', expectedOutput: ['未発見'], indexBase: 0 },
      ],
    },
  },
  {
    lessonId: 'I18', exampleId: 'I18-EX1',
    sections: [
      { heading: '整列済み配列の中央を調べる', paragraphs: ['二分探索は、昇順に整列済みの配列で中央の値を調べ、候補範囲を半分に絞る方法です。未整列の配列には使えません。', '中央の値が検索値より小さければ左側を除き、大きければ右側を除きます。等しいときは位置を記録して探索を終えられます。'] },
      { heading: '候補範囲を狭めていく', paragraphs: ['leftとrightは候補の両端です。中央を調べるごとに、中央を含まない側へ端を移します。leftがrightを越えたら候補はなく、未発見です。'] },
      { heading: '計算量の比較', paragraphs: ['線形探索は最大で全要素を調べます。二分探索は一度の比較で候補を半分にできますが、その速さは整列済みという前提に依存します。'] },
    ],
    example: { code: 'values[0] = 2\nvalues[1] = 5\nvalues[2] = 8\nvalues[3] = 12\nvalues[4] = 16\nvalues[5] = 23\nvalues[6] = 38\nsearch_value = 16\nleft = 0\nright = 要素数(values) - 1\nfound_index = -1\nleft <= right の間繰り返す:\n｜  mid = (left + right) ÷ 2\n｜  もし values[mid] == search_value ならば:\n｜  ｜  found_index = mid\n｜  ｜  left = right + 1\n｜  そうでなくもし values[mid] < search_value ならば:\n｜  ｜  left = mid + 1\n｜  そうでなければ:\n｜  ｜  right = mid - 1\nもし found_index == -1 ならば:\n｜  表示する("未発見")\nそうでなければ:\n｜  表示する(found_index)', input: '', expectedOutput: ['4'], predictPrompt: '中央の添字と、比較ごとに残る範囲を追って検索値の位置を予測しましょう。', tryPrompt: '先頭・末尾・範囲外の値で実行し、未発見時に候補範囲がどう空になるか確認します。', indexBase: 0,
      testCases: [
        { code: 'values[0] = 2\nvalues[1] = 5\nvalues[2] = 8\nvalues[3] = 12\nvalues[4] = 16\nvalues[5] = 23\nvalues[6] = 38\nsearch_value = 2\nleft = 0\nright = 要素数(values) - 1\nfound_index = -1\nleft <= right の間繰り返す:\n｜  mid = (left + right) ÷ 2\n｜  もし values[mid] == search_value ならば:\n｜  ｜  found_index = mid\n｜  ｜  left = right + 1\n｜  そうでなくもし values[mid] < search_value ならば:\n｜  ｜  left = mid + 1\n｜  そうでなければ:\n｜  ｜  right = mid - 1\nもし found_index == -1 ならば:\n｜  表示する("未発見")\nそうでなければ:\n｜  表示する(found_index)', input: '', expectedOutput: ['0'], indexBase: 0 },
        { code: 'values[0] = 2\nvalues[1] = 5\nvalues[2] = 8\nvalues[3] = 12\nvalues[4] = 16\nvalues[5] = 23\nvalues[6] = 38\nsearch_value = 39\nleft = 0\nright = 要素数(values) - 1\nfound_index = -1\nleft <= right の間繰り返す:\n｜  mid = (left + right) ÷ 2\n｜  もし values[mid] == search_value ならば:\n｜  ｜  found_index = mid\n｜  ｜  left = right + 1\n｜  そうでなくもし values[mid] < search_value ならば:\n｜  ｜  left = mid + 1\n｜  そうでなければ:\n｜  ｜  right = mid - 1\nもし found_index == -1 ならば:\n｜  表示する("未発見")\nそうでなければ:\n｜  表示する(found_index)', input: '', expectedOutput: ['未発見'], indexBase: 0 },
      ],
    },
  },
  {
    lessonId: 'I19', exampleId: 'I19-EX1',
    sections: [
      { heading: '隣同士を比べて大きい値を送る', paragraphs: ['バブルソートは隣り合う二つを比べ、昇順に逆なら交換します。一巡すると、その時点で最大の値が未整列部分の末尾へ移ります。', '外側の反復ごとに末尾の確定範囲が一つ広がるため、内側は最後の添字まで比較しません。'] },
      { heading: '比較と交換を区別する', paragraphs: ['隣接する組を調べた回数が比較回数、順序を直すため一時変数を使って値を入れ替えた回数が交換回数です。値が逆順のときだけ交換します。'] },
    ],
    example: { code: 'values[0] = 5\nvalues[1] = 1\nvalues[2] = 4\nvalues[3] = 2\ncomparison_count = 0\nswap_count = 0\ni を 0 から 要素数(values) - 2 まで 1 ずつ増やしながら繰り返す:\n｜  j を 0 から 要素数(values) - i - 2 まで 1 ずつ増やしながら繰り返す:\n｜  ｜  comparison_count = comparison_count + 1\n｜  ｜  もし values[j] > values[j + 1] ならば:\n｜  ｜  ｜  temp = values[j]\n｜  ｜  ｜  values[j] = values[j + 1]\n｜  ｜  ｜  values[j + 1] = temp\n｜  ｜  ｜  swap_count = swap_count + 1\n表示する(values)\n表示する(comparison_count)\n表示する(swap_count)', input: '', expectedOutput: ['1,2,4,5', '6', '4'], predictPrompt: '一巡ごとに末尾へ移る値と、全体の比較・交換回数を予測しましょう。', tryPrompt: '既に整列済み、逆順、重複を含む配列にして結果と回数を比べます。', indexBase: 0 },
  },
  {
    lessonId: 'I20', exampleId: 'I20-EX1',
    sections: [
      { heading: '未整列部分から最小位置を探す', paragraphs: ['選択ソートは、未整列部分を走査して最小値の添字を探し、その位置を未整列部分の先頭と交換します。', '一巡で確定するのは一つの位置です。内側の走査中は候補の添字を更新し、走査が終わってから交換します。'] },
      { heading: '比較回数と交換回数', paragraphs: ['4要素なら比較回数は3+2+1で6回です。各巡回後に一度交換する実装では、位置が同じ場合に交換を省くかどうかで交換回数が変わります。この例は必ず交換を実行します。'] },
    ],
    example: { code: 'values[0] = 5\nvalues[1] = 1\nvalues[2] = 4\nvalues[3] = 2\ncomparison_count = 0\nswap_count = 0\ni を 0 から 要素数(values) - 2 まで 1 ずつ増やしながら繰り返す:\n｜  min_index = i\n｜  j を i + 1 から 要素数(values) - 1 まで 1 ずつ増やしながら繰り返す:\n｜  ｜  comparison_count = comparison_count + 1\n｜  ｜  もし values[j] < values[min_index] ならば:\n｜  ｜  ｜  min_index = j\n｜  temp = values[i]\n｜  values[i] = values[min_index]\n｜  values[min_index] = temp\n｜  swap_count = swap_count + 1\n表示する(values)\n表示する(comparison_count)\n表示する(swap_count)', input: '', expectedOutput: ['1,2,4,5', '6', '3'], predictPrompt: '各巡回で選ばれる最小値と、確定する位置を予測しましょう。', tryPrompt: '値がすでに整列済みでも交換するこの実装の交換回数を数えます。', indexBase: 0 },
  },
  {
    lessonId: 'I21', exampleId: 'I21-EX1',
    sections: [
      { heading: '整列済み部分へ一つずつ挿入する', paragraphs: ['挿入ソートは、左側を整列済みとして保ち、次の値を取り出して適切な位置へ挿入します。大きい値を右へずらし、空いた位置へkeyを入れます。', 'keyを先に保存するのは、要素をずらす途中で元の値が上書きされないようにするためです。'] },
      { heading: 'ずらした回数を数える', paragraphs: ['この例はshift_countを、既存要素を右へ移動した回数として数えます。keyを最後の位置へ置く代入は移動回数に含めません。比較回数とも別の量です。'] },
    ],
    example: { code: 'values[0] = 5\nvalues[1] = 2\nvalues[2] = 4\nvalues[3] = 1\nshift_count = 0\ni を 1 から 要素数(values) - 1 まで 1 ずつ増やしながら繰り返す:\n｜  key = values[i]\n｜  j = i - 1\n｜  j >= 0 かつ values[j] > key の間繰り返す:\n｜  ｜  values[j + 1] = values[j]\n｜  ｜  shift_count = shift_count + 1\n｜  ｜  j = j - 1\n｜  values[j + 1] = key\n表示する(values)\n表示する(shift_count)', input: '', expectedOutput: ['1,2,4,5', '5'], predictPrompt: 'keyが入るまでに右へ移動する値と、shift_countを追いましょう。', tryPrompt: '整列済み、逆順、重複を含む配列でずらし回数を比べます。', indexBase: 0 },
  },
  {
    lessonId: 'I22', exampleId: 'I22-EX1',
    sections: [
      { heading: '順序の向きは比較条件で決まる', paragraphs: ['隣接する二値を交換する条件を変えると、昇順と降順を切り替えられます。昇順は左が右より大きいとき、降順は左が右より小さいときに交換します。', '要素数やループ範囲は共通で、変更するのは比較条件です。条件と出力の順序が一致するか確認します。'] },
      { heading: '降順で一巡を追う', paragraphs: ['例ではascendingをfalseにし、4、1、5、2を降順へ並べます。同じ処理をtrueにすると昇順になります。入力値を先に並べ替える処理はありません。'] },
    ],
    example: { code: 'values[0] = 4\nvalues[1] = 1\nvalues[2] = 5\nvalues[3] = 2\nascending = false\ni を 0 から 要素数(values) - 2 まで 1 ずつ増やしながら繰り返す:\n｜  j を 0 から 要素数(values) - i - 2 まで 1 ずつ増やしながら繰り返す:\n｜  ｜  exchange = false\n｜  ｜  もし ascending ならば:\n｜  ｜  ｜  exchange = values[j] > values[j + 1]\n｜  ｜  そうでなければ:\n｜  ｜  ｜  exchange = values[j] < values[j + 1]\n｜  ｜  もし exchange ならば:\n｜  ｜  ｜  temp = values[j]\n｜  ｜  ｜  values[j] = values[j + 1]\n｜  ｜  ｜  values[j + 1] = temp\n表示する(values)', input: '', expectedOutput: ['5,4,2,1'], predictPrompt: 'ascendingがfalseなので、どちら向きの隣接値が交換されるかを追います。', tryPrompt: 'ascendingをtrueへ変えて同じ配列を実行し、比較条件だけで結果が反転することを確認します。', indexBase: 0 },
  },
  {
    lessonId: 'I23', exampleId: 'I23-EX1',
    sections: [
      { heading: '比較回数と交換回数を分ける', paragraphs: ['比較回数は二つの値の大小を判定した回数です。交換回数は順序を直すため配列要素を入れ替えた回数です。比較しても順序が正しければ交換しません。', '交換を複数の代入で実装する場合、代入文の回数とも異なります。設問が数える対象を先に確認します。'] },
      { heading: '入力の並びで交換回数が変わる', paragraphs: ['早期終了のない4要素のバブルソートは比較6回です。整列済み入力なら交換0回、逆順なら交換6回になります。入力とコードの両方から数えます。'] },
    ],
    example: { code: 'values[0] = 1\nvalues[1] = 2\nvalues[2] = 3\nvalues[3] = 4\ncomparison_count = 0\nswap_count = 0\ni を 0 から 要素数(values) - 2 まで 1 ずつ増やしながら繰り返す:\n｜  j を 0 から 要素数(values) - i - 2 まで 1 ずつ増やしながら繰り返す:\n｜  ｜  comparison_count = comparison_count + 1\n｜  ｜  もし values[j] > values[j + 1] ならば:\n｜  ｜  ｜  temp = values[j]\n｜  ｜  ｜  values[j] = values[j + 1]\n｜  ｜  ｜  values[j + 1] = temp\n｜  ｜  ｜  swap_count = swap_count + 1\n表示する(values)\n表示する(comparison_count)\n表示する(swap_count)', input: '', expectedOutput: ['1,2,3,4', '6', '0'], predictPrompt: '整列済み入力なので交換はない一方、隣接比較は何回でしょうか。', tryPrompt: '初期配列を逆順にし、比較回数と交換回数の違いを確認します。', indexBase: 0 },
  },
  {
    lessonId: 'I24', exampleId: 'I24-EX1',
    sections: [
      { heading: '比較回数だけでなく前提を見る', paragraphs: ['線形探索は未整列データにも使えます。二分探索は比較回数を抑えられますが、配列が整列済みである必要があります。', '探索回数のほか、事前の整列にかかる処理やデータの更新頻度も考えます。整列の比較・交換回数は対象コードで定義を確かめます。'] },
      { heading: '同じ入力で二つの探索を比べる', paragraphs: ['例では昇順配列と検索値を共通にし、両方の探索が返す位置と要素比較数を表示します。実行トレースで候補の絞り方も比べられます。'] },
    ],
    example: { code: 'values[0] = 2\nvalues[1] = 5\nvalues[2] = 8\nvalues[3] = 12\nvalues[4] = 16\nvalues[5] = 23\nvalues[6] = 38\nsearch_value = 16\nlinear_count = 0\nlinear_index = -1\ni = 0\ni < 要素数(values) かつ linear_index == -1 の間繰り返す:\n｜  linear_count = linear_count + 1\n｜  もし values[i] == search_value ならば:\n｜  ｜  linear_index = i\n｜  i = i + 1\nbinary_count = 0\nleft = 0\nright = 要素数(values) - 1\nbinary_index = -1\nleft <= right の間繰り返す:\n｜  mid = (left + right) ÷ 2\n｜  binary_count = binary_count + 1\n｜  もし values[mid] == search_value ならば:\n｜  ｜  binary_index = mid\n｜  ｜  left = right + 1\n｜  そうでなくもし values[mid] < search_value ならば:\n｜  ｜  left = mid + 1\n｜  そうでなければ:\n｜  ｜  right = mid - 1\n表示する(linear_index)\n表示する(linear_count)\n表示する(binary_index)\n表示する(binary_count)', input: '', expectedOutput: ['4', '5', '4', '3'], predictPrompt: '同じ検索値の位置に加え、それぞれが比較する要素数を予測しましょう。', tryPrompt: '先頭や末尾の値を探し、比較回数が位置によって変わることを確認します。', indexBase: 0 },
  },
  {
    lessonId: 'I25', exampleId: 'I25-EX1',
    sections: [
      { heading: '乱数は決めた範囲から値を選ぶ', paragraphs: ['乱数は、実行のたびに変わる値を生成します。このランナーの乱数関数は0以上1未満の小数を返します。', '同じコードでも出力が毎回同じとは限りません。教材検査では決め打ちの値と比較せず、仕様で定めた範囲に入ることを繰り返し確認します。'] },
      { heading: '範囲を変換して使う', paragraphs: ['0以上1未満の値に定数を掛けると、範囲も同じ倍率で変わります。整数範囲へ変換する場合は、問題中の端点の含み方と切り捨て方法を確認します。'] },
    ],
    example: { code: 'sample = 乱数()\n表示する(sample)', input: '', expectedOutput: [], expectedOutputRanges: [{ min: 0, max: 1, maxInclusive: false }], predictPrompt: '出力が取りうる下端と上端を確認しましょう。', tryPrompt: '何度か実行し、毎回0以上1未満に収まるか確かめます。', indexBase: 0 },
  },
  {
    lessonId: 'I26', exampleId: 'I26-EX1',
    sections: [
      { heading: '試行回数と成功回数を分けて数える', paragraphs: ['反復試行では、決めた回数だけ乱数を生成します。成功条件を満たした回だけsuccess_countを増やし、試行回数とは別に管理します。', 'このモデルは乱数が0.3未満なら成功と定義します。連続値の一様乱数を仮定すれば成功確率は0.3ですが、有限回の結果は毎回変動します。'] },
      { heading: '結果を確率そのものと混同しない', paragraphs: ['10回中の成功回数は0〜10の整数です。成功割合success_count÷trial_countは観測値で、0.3と必ず一致するわけではありません。'] },
    ],
    example: { code: 'trial_count = 10\nsuccess_count = 0\ni を 1 から trial_count まで 1 ずつ増やしながら繰り返す:\n｜  sample = 乱数()\n｜  もし sample < 0.3 ならば:\n｜  ｜  success_count = success_count + 1\n表示する(trial_count)\n表示する(success_count)', input: '', expectedOutput: [], expectedOutputRanges: [{ min: 10, max: 10, maxInclusive: true }, { min: 0, max: 10, maxInclusive: true }], predictPrompt: '固定される試行回数と変動する成功回数の範囲を予測します。', tryPrompt: '繰り返し回数を100に変え、成功割合が0.3付近でも毎回異なることを確かめます。', indexBase: 0 },
  },
  {
    lessonId: 'I27', exampleId: 'I27-EX1',
    sections: [
      { heading: '到着時刻・開始時刻・終了時刻', paragraphs: ['処理を一つの窓口で順に行うとき、開始時刻は到着時刻と窓口が空く時刻の遅い方です。終了時刻は開始時刻に処理時間を加えます。この例の単位は分です。', '待ち時間は開始時刻から到着時刻を引いた値です。時刻そのものと、時刻どうしの差である経過時間を区別します。'] },
      { heading: '直前の終了状態を次へ渡す', paragraphs: ['finishを更新しながら次の到着を処理します。新しい客が到着する前に窓口が空いていれば待ち時間は0、まだ処理中なら終了まで待ちます。'] },
    ],
    example: { code: 'arrival[0] = 0\narrival[1] = 2\narrival[2] = 5\nduration[0] = 3\nduration[1] = 2\nduration[2] = 1\nfinish = 0\ntotal_wait = 0\ni を 0 から 2 まで 1 ずつ増やしながら繰り返す:\n｜  start = 最大値(arrival[i], finish)\n｜  total_wait = total_wait + start - arrival[i]\n｜  finish = start + duration[i]\n表示する(finish)\n表示する(total_wait)', input: '', expectedOutput: ['6', '1'], predictPrompt: '各客の開始・終了時刻と待ち時間を順に追いましょう。', tryPrompt: '2人目の到着を4へ変え、窓口が空いて待ち時間がなくなるケースと比べます。', indexBase: 0, timeAxis: { arrivalArray: 'arrival', startVariable: 'start', finishVariable: 'finish', indexVariable: 'i', indexBase: 0, entityLabel: '客', unit: '分' } },
  },
  {
    lessonId: 'I28', exampleId: 'I28-EX1',
    sections: [
      { heading: '現実の条件を変数と規則へ置き換える', paragraphs: ['モデル化では、対象・状態・時間単位・更新規則を決め、必要な情報を変数にします。現実の全てを表すのではなく、問いに必要な条件を選びます。', '在庫モデルでは、初期在庫に入荷を加え、販売数を引きます。在庫が負にならない制約を入れるかどうかも仕様として決めます。'] },
      { heading: '日ごとの状態遷移を追う', paragraphs: ['例では毎日、朝の入荷を加えてから販売します。更新の順序が逆なら、その日の販売に使える在庫が変わります。'] },
    ],
    example: { code: 'stock = 5\narrival[0] = 3\nsales[0] = 4\narrival[1] = 0\nsales[1] = 2\ni を 0 から 1 まで 1 ずつ増やしながら繰り返す:\n｜  stock = stock + arrival[i]\n｜  stock = stock - sales[i]\n表示する(stock)', input: '', expectedOutput: ['2'], predictPrompt: '各日の入荷と販売を反映した後の在庫を予測しましょう。', tryPrompt: '入荷と販売の処理順を逆にした場合、現実のどの条件を別に表す必要があるか考えます。', indexBase: 0 },
  },
  {
    lessonId: 'A01', exampleId: 'A01-EX1',
    sections: [
      { heading: '反復回数は各条件から数える', paragraphs: ['外側が3回、内側が4回なら本体は12回です。ただし内側の範囲が外側変数で変わる場合、各回の範囲を列挙します。', '対象組を一度ずつ数えるコードでは、添字の開始関係が重複や漏れを決めます。'] },
      { heading: 'ループ本体の実行数', paragraphs: ['例は二つのカウンタの組を調べ、組ごとにpair_countを増やします。'] },
    ],
    example: { code: 'pair_count = 0\ni を 1 から 3 まで 1 ずつ増やしながら繰り返す:\n｜  j を 1 から 4 まで 1 ずつ増やしながら繰り返す:\n｜  ｜  pair_count = pair_count + 1\n表示する(pair_count)', input: '', expectedOutput: ['12'], predictPrompt: '内側本体が何回動き、合計何組になるか予測します。', tryPrompt: '内側の終点をiに連動させ、単純な積で数えられない場合を表にします。', indexBase: 0 },
  },
  {
    lessonId: 'A02', exampleId: 'A02-EX1',
    sections: [
      { heading: '境界を含む条件を検証する', paragraphs: ['複合条件では各比較の真偽と、かつ/またはの結合結果を分けて記録します。境界値では不等号の向きが結果を変えます。', '短絡評価が仕様で決まっていない場合、右側条件が必ず実行されるとは仮定しません。'] },
      { heading: '端点を代入する', paragraphs: ['対象範囲は60以上80未満です。59、60、79、80を調べれば、含む端と含まない端を確認できます。'] },
    ],
    example: { code: 'score = 60\naccepted = score >= 60 かつ score < 80\n表示する(accepted)', input: '', expectedOutput: ['true'], predictPrompt: '60と80が範囲に含まれるか、比較に分けて確認します。', tryPrompt: 'scoreを59、79、80へ変え、各境界での真偽を確かめます。', indexBase: 0 },
  },
  {
    lessonId: 'A03', exampleId: 'A03-EX1',
    sections: [
      { heading: '状態遷移は更新順まで含めて読む', paragraphs: ['状態変数は現在値とイベントの順で次の値が決まります。同じイベントでも更新順が違えば結果が異なります。', '例では入荷を加えてから注文数を引きます。処理後の在庫を次の日へ渡します。'] },
      { heading: '制約をモデルの外に置かない', paragraphs: ['この例は在庫不足を許す簡略モデルで、負の在庫もそのまま表します。現実の在庫制約を扱うなら、販売拒否や欠品を仕様へ追加します。'] },
    ],
    example: { code: 'stock = 4\narrival[0] = 1\norders[0] = 3\narrival[1] = 0\norders[1] = 5\ni を 0 から 1 まで 1 ずつ増やしながら繰り返す:\n｜  stock = stock + arrival[i]\n｜  stock = stock - orders[i]\n表示する(stock)', input: '', expectedOutput: ['-3'], predictPrompt: '各イベント後の在庫を追い、最後の状態を求めます。', tryPrompt: '負在庫を認めない条件を加えるなら、注文をどう扱うか仕様を決めます。', indexBase: 0 },
  },
  {
    lessonId: 'A04', exampleId: 'A04-EX1',
    sections: [
      { heading: '複数関数を呼び出し順に追う', paragraphs: ['関数を入れ子で呼ぶと、内側の引数と戻り値が確定してから外側の関数へ渡ります。関数名だけでなく値の受け渡しを順に記録します。', 'このランナーはユーザー定義関数を実行しません。下の関係図は問題文で与えられた関数仕様を読むためのもので、実行コードではありません。'] },
      { heading: '内側から値を確定する', paragraphs: ['加算する関数が2と3から5を返し、その値を二倍する関数へ渡して10になります。'] },
    ],
    example: { code: '問題で与えられた関数仕様\n加算する(a, b) は a + b を返す\n二倍する(x) は x × 2 を返す\n\n呼び出し: 二倍する(加算する(2, 3))\n内側の戻り値: 5\n外側の戻り値: 10', input: '', expectedOutput: [], predictPrompt: '内側と外側の関数が何を受け取り、何を返すか追います。', tryPrompt: '引数を3と4へ変え、内側の戻り値が外側へ渡る順で結果を書きます。', indexBase: 0, executionMode: 'read-only', executionNotice: '関数呼び出し関係の読解例です。ユーザー定義関数を含むため、このランナーでは動かせません。', functionTrace: [{ call: '加算する(2, 3)', depth: 1, arguments: 'a = 2、b = 3', localWork: '2 + 3', returnValue: '5' }, { call: '二倍する(5)', depth: 0, arguments: 'x = 5（内側の戻り値）', localWork: '5 × 2', returnValue: '10' }] },
  },
  {
    lessonId: 'A05', exampleId: 'A05-EX1',
    sections: [
      { heading: '空範囲と一要素を分ける', paragraphs: ['0からn−1までのループはn=0なら本体を実行せず、n=1なら添字0を一度処理します。', '先頭要素へアクセスする前に長さを調べます。空配列では有効な添字が一つもありません。'] },
      { heading: '空の場合の結果を決める', paragraphs: ['例ではn=0なのでsumは0のままです。空集合の合計を0とするモデルです。最大値のように初期値が定まらない処理では別の仕様が必要です。'] },
    ],
    example: { code: 'n = 0\nsum = 0\ni を 0 から n - 1 まで 1 ずつ増やしながら繰り返す:\n｜  sum = sum + 1\n表示する(sum)', input: '', expectedOutput: ['0'], predictPrompt: 'nが0のときループ範囲とsumがどうなるか確認します。', tryPrompt: 'nを1に変え、ループがちょうど一回動くことを確かめます。', indexBase: 0 },
  },
  {
    lessonId: 'A06', exampleId: 'A06-EX1',
    sections: [
      { heading: '整数除算の丸め方向を確認する', paragraphs: ['このランナーの整数除算は商を0方向へ切り捨てます。負数では床関数の切り捨てと異なり、−17÷5は−3です。', '余りは元の数−商×除数で確かめられます。−17−(−3×5)=−2です。問題で別の丸め規則が定義された場合はそちらに従います。'] },
      { heading: '小数除算と区別する', paragraphs: ['小数除算では−17/5は−3.4です。演算記号から整数除算か小数除算かを判定します。'] },
    ],
    example: { code: 'quotient = -17 ÷ 5\nremainder = -17 % 5\ndecimal = -17 / 5\n表示する(quotient)\n表示する(remainder)\n表示する(decimal)', input: '', expectedOutput: ['-3', '-2', '-3.4'], predictPrompt: '商・余り・小数の三つの結果を予測しましょう。', tryPrompt: '17と−17を比べ、商と余りの符号を確認します。', indexBase: 0 },
  },
  {
    lessonId: 'A07', exampleId: 'A07-EX1',
    sections: [
      { heading: '候補範囲と条件を分けて列挙する', paragraphs: ['全探索は条件を満たす候補を重複や漏れなく調べる方法です。候補の範囲と採用条件を別々に確認します。', '例では異なる二位置の値の合計が10になる組を数えます。jをi+1から始めるため、同じ組の逆順や同じ要素同士を含めません。'] },
      { heading: '候補数と採用数を区別する', paragraphs: ['全候補の組を検査した数と、条件を満たした組の数は別です。条件が一つも成立しない場合も探索自体は全範囲を調べます。'] },
    ],
    example: { code: 'values[0] = 2\nvalues[1] = 4\nvalues[2] = 6\nvalues[3] = 8\nmatch_count = 0\ni を 0 から 要素数(values) - 2 まで 1 ずつ増やしながら繰り返す:\n｜  j を i + 1 から 要素数(values) - 1 まで 1 ずつ増やしながら繰り返す:\n｜  ｜  もし values[i] + values[j] == 10 ならば:\n｜  ｜  ｜  match_count = match_count + 1\n表示する(match_count)', input: '', expectedOutput: ['2'], predictPrompt: '条件を満たす異なる位置の組がいくつあるか列挙します。', tryPrompt: '条件を11へ変え、候補数は同じでも採用数が変わることを確かめます。', indexBase: 0 },
  },
  {
    lessonId: 'A08', exampleId: 'A08-EX1',
    sections: [
      { heading: '順序のない組を一度ずつ数える', paragraphs: ['組合せでは(A,B)と(B,A)を同じ組と扱います。j=i+1から始めれば、対角線と逆順の重複を除けます。', 'n個から二つ選ぶ候補数はn(n−1)/2です。二重ループの実行数と式が一致するか小さなnで検算します。'] },
      { heading: '対角線を含めない', paragraphs: ['iとjを同じ範囲から始めると、自分自身との組も含みます。開始値を一つずらす意味を実際の添字の組で説明できます。'] },
    ],
    example: { code: 'pair_count = 0\ni を 0 から 3 まで 1 ずつ増やしながら繰り返す:\n｜  j を i + 1 から 3 まで 1 ずつ増やしながら繰り返す:\n｜  ｜  pair_count = pair_count + 1\n表示する(pair_count)', input: '', expectedOutput: ['6'], predictPrompt: '4個から選ぶ異なる位置の組が重複なしで何組あるか数えます。', tryPrompt: 'jをiから始めた場合に余分に含まれる組を列挙します。', indexBase: 0 },
  },
  {
    lessonId: 'A09', exampleId: 'A09-EX1',
    sections: [
      { heading: '順位の同点規則を式にする', paragraphs: ['競技順位は、自分より高い値の個数に1を足して求められます。同点なら高い値の個数が等しいため同じ順位になり、次の順位は飛びます。', '同順位を詰める順位付けでは別の式になります。問題文の同点規則を確認してから順位を計算します。'] },
      { heading: '同点と次順位を検算する', paragraphs: ['90、80、80、70の競技順位は1、2、2、4です。3位を飛ばすのは、80点より高い値が一つだけだからです。'] },
    ],
    example: { code: 'score[0] = 90\nscore[1] = 80\nscore[2] = 80\nscore[3] = 70\ni を 0 から 3 まで 1 ずつ増やしながら繰り返す:\n｜  rank[i] = 1\n｜  j を 0 から 3 まで 1 ずつ増やしながら繰り返す:\n｜  ｜  もし score[j] > score[i] ならば:\n｜  ｜  ｜  rank[i] = rank[i] + 1\n表示する(rank[0])\n表示する(rank[1])\n表示する(rank[2])\n表示する(rank[3])', input: '', expectedOutput: ['1', '2', '2', '4'], predictPrompt: '各点数より高い人の数を数えて、同点順位を求めます。', tryPrompt: '比較を>=にすると順位がどう崩れるか、同点の値で調べます。', indexBase: 0 },
  },
  {
    lessonId: 'A10', exampleId: 'A10-EX1',
    sections: [
      { heading: '結果を保ちながら不要な比較を止める', paragraphs: ['線形探索は先頭から調べ、最初の一致を見つけたら終了できます。停止後に必要な処理が残っていないか確認してから早期終了を入れます。', '一度だけ見つかるかを判定するなら、最初の一致で止めても結果は変わりません。最後の一致や重複数が必要なら停止できません。'] },
      { heading: '位置と比較数を記録する', paragraphs: ['例は検索値7の最初の位置を返します。先頭にあると比較1回、末尾にあると4回です。'] },
    ],
    example: { code: 'values[0] = 7\nvalues[1] = 4\nvalues[2] = 7\nvalues[3] = 2\nsearch_value = 7\nfound_index = -1\ncomparison_count = 0\ni = 0\ni < 要素数(values) かつ found_index == -1 の間繰り返す:\n｜  comparison_count = comparison_count + 1\n｜  もし values[i] == search_value ならば:\n｜  ｜  found_index = i\n｜  i = i + 1\n表示する(found_index)\n表示する(comparison_count)', input: '', expectedOutput: ['0', '1'], predictPrompt: '最初の一致で止まるとき、後続要素を何回比較するか予測します。', tryPrompt: '検索値を4へ変え、早期終了しても最初の一致位置が返ることを確かめます。', indexBase: 0,
      testCases: [{ code: 'values[0] = 7\nvalues[1] = 4\nvalues[2] = 7\nvalues[3] = 2\nsearch_value = 4\nfound_index = -1\ncomparison_count = 0\ni = 0\ni < 要素数(values) かつ found_index == -1 の間繰り返す:\n｜  comparison_count = comparison_count + 1\n｜  もし values[i] == search_value ならば:\n｜  ｜  found_index = i\n｜  i = i + 1\n表示する(found_index)\n表示する(comparison_count)', input: '', expectedOutput: ['1', '2'], indexBase: 0 }],
    },
  },
  {
    lessonId: 'A11', exampleId: 'A11-EX1',
    sections: [
      { heading: '入力サイズと比較回数の増え方を見る', paragraphs: ['線形走査の比較は要素数nに比例します。全ての異なる組を調べる二重ループはn(n−1)/2回で、nが増えるとより速く増えます。', '実行時間は環境にも左右されます。小さな入力の秒数だけではなく、比較回数の増え方を比べます。'] },
      { heading: '同じnで数える', paragraphs: ['n=8では一回走査が8回、全組列挙が28回です。これはそれぞれの処理対象が異なる例なので、比較する際は何を求めているかも確認します。'] },
    ],
    example: { code: 'n = 8\nlinear_checks = 0\nall_pairs = 0\ni を 0 から n - 1 まで 1 ずつ増やしながら繰り返す:\n｜  linear_checks = linear_checks + 1\ni を 0 から n - 2 まで 1 ずつ増やしながら繰り返す:\n｜  j を i + 1 から n - 1 まで 1 ずつ増やしながら繰り返す:\n｜  ｜  all_pairs = all_pairs + 1\n表示する(linear_checks)\n表示する(all_pairs)', input: '', expectedOutput: ['8', '28'], predictPrompt: '一回走査と異なる組の列挙の比較回数を予測しましょう。', tryPrompt: 'nを16へ変え、二つの回数が何倍になるか比べます。', indexBase: 0 },
  },
  {
    lessonId: 'A12', exampleId: 'A12-EX1',
    sections: [
      { heading: '増加傾向を大づかみに表す', paragraphs: ['O(n)は処理回数が入力サイズにおおむね比例して増えること、O(n²)は二重ループなどでおおむね二乗に比例して増えることを表します。定数倍や小さな項を省き、増加の主な傾向を示します。', 'これは実行時間の秒数そのものではなく、入力サイズに対する増え方の分類です。'] },
      { heading: '入力を倍にしたときの目安', paragraphs: ['nが2倍ならO(n)は約2倍、O(n²)は約4倍の処理量になります。実際のコードでは境界やデータによる差があるため、構造を確認します。'] },
    ],
    example: { code: 'O(n): n が2倍なら処理量は約2倍\nO(n^2): n が2倍なら処理量は約4倍\nこれは傾向の比較で、実行秒数ではない', input: '', expectedOutput: [], predictPrompt: '入力サイズを2倍にしたとき、それぞれの増加倍率を比べます。', tryPrompt: 'n=100からn=200にした場合の比較回数の目安を計算します。', indexBase: 0, executionMode: 'read-only', executionNotice: '計算量の増加傾向を説明する記述です。擬似言語コードではありません。' },
  },
  {
    lessonId: 'A13', exampleId: 'A13-EX1',
    sections: [
      { heading: '局所的に最善の選択でも全体最適とは限らない', paragraphs: ['貪欲法は各段階でその場の基準に合う選択をします。常に最適解になるとは限らず、対象の問題に対して正しさの根拠が必要です。', '額面1、3、4の硬貨で6を作る例では、最大額面を先に選ぶと4+1+1の3枚です。3+3なら2枚で済みます。'] },
      { heading: '反例で最適性を検査する', paragraphs: ['一つの反例で「常に最適」という主張は否定できます。問題全体の最適性を示すには、全ての入力で成り立つ証明や仕様が必要です。'] },
    ],
    example: { code: 'amount = 6\ncoin_count = 0\nもし amount >= 4 ならば:\n｜  amount = amount - 4\n｜  coin_count = coin_count + 1\nもし amount >= 3 ならば:\n｜  amount = amount - 3\n｜  coin_count = coin_count + 1\namount >= 1 の間繰り返す:\n｜  amount = amount - 1\n｜  coin_count = coin_count + 1\n表示する(coin_count)\n表示する(2)', input: '', expectedOutput: ['3', '2'], predictPrompt: '最大額面から選ぶ方法の枚数と、示された別の組合せを比べます。', tryPrompt: '額面や金額を変え、局所選択が最適とは限らない例を探します。', indexBase: 0 },
  },
  {
    lessonId: 'A14', exampleId: 'A14-EX1',
    sections: [
      { heading: '条件付きの試行結果を分類する', paragraphs: ['各試行で乱数を一つ生成し、条件を満たしたかを分類します。成功回数と試行回数を別に持ち、比率を推定値として扱います。', '乱数が独立で一様という仮定や成功条件を明示し、有限回の観測値を理論確率そのものと混同しません。'] },
      { heading: '出力範囲から誤りを見つける', paragraphs: ['10試行の成功数は0から10の整数です。成功数が試行数を超えたら、初期化や増加条件に誤りがあります。'] },
    ],
    example: { code: 'trials = 10\nsuccesses = 0\ni を 1 から trials まで 1 ずつ増やしながら繰り返す:\n｜  first = 乱数()\n｜  second = 乱数()\n｜  もし first < 0.5 かつ second < 0.5 ならば:\n｜  ｜  successes = successes + 1\n表示する(successes)', input: '', expectedOutput: [], expectedOutputRanges: [{ min: 0, max: 10, maxInclusive: true }], predictPrompt: '二つの条件が同時に成立する回数の範囲を予測します。', tryPrompt: '一方の条件をまたはへ変え、成功条件と成功数が変わることを確認します。', indexBase: 0 },
  },
  {
    lessonId: 'A15', exampleId: 'A15-EX1',
    sections: [
      { heading: '面積比を乱数で近似する', paragraphs: ['単位正方形内で一様な点を生成し、x²+y²≤1を満たす点を数えると、四分円の面積比から円周率を近似できます。推定値は4×内側の点数÷全試行数です。', '有限回の結果は乱数列で変動します。試行数を増やすと一般にばらつきは小さくなりますが、個々の実行で必ず近づくとは限りません。'] },
      { heading: '幾何条件と標本数を確認する', paragraphs: ['x,yはいずれも0以上1未満です。判定対象は四分円なので、推定値の上限は4です。実行検査では固定の近似値でなく内側の点数と推定範囲を確認します。'] },
    ],
    example: { code: 'trials = 100\ninside = 0\ni を 1 から trials まで 1 ずつ増やしながら繰り返す:\n｜  x = 乱数()\n｜  y = 乱数()\n｜  もし x * x + y * y <= 1 ならば:\n｜  ｜  inside = inside + 1\nestimate = 4 * inside / trials\n表示する(inside)\n表示する(estimate)', input: '', expectedOutput: [], expectedOutputRanges: [{ min: 0, max: 100, maxInclusive: true }, { min: 0, max: 4, maxInclusive: true }], predictPrompt: '内側の点数の範囲と推定値の意味を確認しましょう。', tryPrompt: '試行数を1000へ増やし、異なる実行の推定値の変動を比べます。', indexBase: 0 },
  },
  {
    lessonId: 'A16', exampleId: 'A16-EX1',
    sections: [
      { heading: '到着時刻と処理時間から待ちを求める', paragraphs: ['一つの窓口へ順に到着する客を扱います。開始は到着時刻と直前の終了時刻の大きい方、待ち時間は開始から到着を引いた値です。この例の単位は分です。', '同時刻に到着した客の順序は入力順とするモデルです。並べ替えが必要なら、その規則も仕様に含めます。'] },
      { heading: '合計待ち時間を更新する', paragraphs: ['各客の待ちを積算し、処理後の終了時刻を次の客へ渡します。到着順に処理する前提と、複数窓口を扱わない制限を読み取ります。'] },
    ],
    example: { code: 'arrival[0] = 0\narrival[1] = 1\narrival[2] = 2\nduration[0] = 3\nduration[1] = 2\nduration[2] = 1\nfinish = 0\ntotal_wait = 0\ni を 0 から 2 まで 1 ずつ増やしながら繰り返す:\n｜  start = 最大値(arrival[i], finish)\n｜  total_wait = total_wait + start - arrival[i]\n｜  finish = start + duration[i]\n表示する(finish)\n表示する(total_wait)', input: '', expectedOutput: ['6', '5'], predictPrompt: '到着・開始・終了と客ごとの待ち時間を順に求めます。', tryPrompt: '到着時刻を0,3,5へ変え、待ち時間が0になる客を確かめます。', indexBase: 0, timeAxis: { arrivalArray: 'arrival', startVariable: 'start', finishVariable: 'finish', indexVariable: 'i', indexBase: 0, entityLabel: '客', unit: '分' } },
  },
  {
    lessonId: 'A17', exampleId: 'A17-EX1',
    sections: [
      { heading: '容量制約を守りながら割り当てる', paragraphs: ['資源配分では、候補を順に確認し、条件を満たすものへ限られた資源を割り当てます。accepted_countを更新し、容量を超えない条件を毎回確認します。', 'この例は申込順に優先し、得点が70以上なら座席を割り当てる単純な規則です。最適化や公平性は別の要件として扱います。'] },
      { heading: '割り当て済み状態を保つ', paragraphs: ['座席数が2に達した後は、それ以上割り当てません。拒否された候補を再検討するかどうかは、このモデルでは行いません。'] },
    ],
    example: { code: 'score[0] = 80\nscore[1] = 65\nscore[2] = 90\nscore[3] = 75\naccepted = 0\ni を 0 から 3 まで 1 ずつ増やしながら繰り返す:\n｜  もし accepted < 2 かつ score[i] >= 70 ならば:\n｜  ｜  accepted = accepted + 1\n｜  ｜  seat[i] = 1\n｜  そうでなければ:\n｜  ｜  seat[i] = 0\n表示する(accepted)\n表示する(seat)', input: '', expectedOutput: ['2', '1,0,1,0'], predictPrompt: '申込順と容量2の制約で、誰に資源が割り当てられるか追います。', tryPrompt: '申込順を入れ替え、同じ基準でも割当対象が変わるかを比べます。', indexBase: 0 },
  },
  {
    lessonId: 'A18', exampleId: 'A18-EX1',
    sections: [
      { heading: '発注条件と納品時点を分ける', paragraphs: ['在庫モデルでは、販売後の残数を発注点と比べます。発注が起きた日と納品される日を別に管理し、納品前の在庫に注文数を足さないようにします。', '例は発注の翌日に納品される単純なモデルです。発注残orders_dueを状態として持ち、日をまたいで次の処理へ渡します。'] },
      { heading: '一日ずれた更新を追う', paragraphs: ['初日在庫5から4個売ると残り1個で発注します。翌日に5個が届いて3個を売るため、最後は3個です。'] },
    ],
    example: { code: 'stock = 5\norders_due = 0\nsales[0] = 4\nsales[1] = 3\norder_count = 0\ni を 0 から 1 まで 1 ずつ増やしながら繰り返す:\n｜  stock = stock + orders_due\n｜  orders_due = 0\n｜  stock = stock - sales[i]\n｜  もし stock <= 1 ならば:\n｜  ｜  orders_due = 5\n｜  ｜  order_count = order_count + 1\n表示する(stock)\n表示する(order_count)', input: '', expectedOutput: ['3', '1'], predictPrompt: '発注分が翌日に届く順序で、各日の在庫状態を追いましょう。', tryPrompt: '発注条件を stock <= 2 に変え、発注日の変化を確認します。', indexBase: 0 },
  },
  {
    lessonId: 'A19', exampleId: 'A19-EX1',
    sections: [
      { heading: '同じ需要で条件だけを変えて比べる', paragraphs: ['モデルの条件変更を比較するときは、入力データと他の規則を固定します。例では同じ販売数を使い、発注点だけを2と4で比べます。', 'この簡略モデルは販売直後に補充します。納品遅延や発注残を含めないため、現実への適用範囲は限定されます。'] },
      { heading: '出力差を原因へ結びつける', paragraphs: ['発注点が高い条件では早く補充され、最後の在庫が多くなります。発注回数や保管費用も合わせて比較すれば、条件選択の利点と負担を検討できます。'] },
    ],
    example: { code: 'sales[0] = 3\nsales[1] = 2\nsales[2] = 4\nstock_low = 6\norders_low = 0\nstock_high = 6\norders_high = 0\ni を 0 から 2 まで 1 ずつ増やしながら繰り返す:\n｜  stock_low = stock_low - sales[i]\n｜  もし stock_low < 2 ならば:\n｜  ｜  stock_low = stock_low + 5\n｜  ｜  orders_low = orders_low + 1\n｜  stock_high = stock_high - sales[i]\n｜  もし stock_high < 4 ならば:\n｜  ｜  stock_high = stock_high + 5\n｜  ｜  orders_high = orders_high + 1\n表示する(stock_low)\n表示する(orders_low)\n表示する(stock_high)\n表示する(orders_high)', input: '', expectedOutput: ['2', '1', '7', '2'], predictPrompt: '同じ販売データで発注点2と4の在庫・発注回数を追います。', tryPrompt: '販売数を一箇所変え、二つの条件の出力差がどの処理から生じたか確認します。', indexBase: 0 },
  },
  {
    lessonId: 'A20', exampleId: 'A20-EX1',
    sections: [
      { heading: '文章を入力・処理・出力へ分ける', paragraphs: ['長い問題文は、対象データ、処理の順序、条件、求める出力に分けて読みます。ここでは4日分の利用者数から、条件を満たした日数を数える仕様です。', '配列usersの添字iが日を表し、countは条件成立日数を表すと対応づけます。言葉で書かれた仕様と変数の役割を先に固定してから追います。'] },
      { heading: '仕様を短い表にする', paragraphs: ['入力は[12, 18, 20, 15]、基準は18人以上、出力は該当日数です。対象範囲は添字0から3までで、境界の18も数えます。'] },
    ],
    example: { code: 'users[0] = 12\nusers[1] = 18\nusers[2] = 20\nusers[3] = 15\ncount = 0\ni を 0 から 3 まで 1 ずつ増やしながら繰り返す:\n｜  もし users[i] >= 18 ならば:\n｜  ｜  count = count + 1\n表示する(count)', input: '', expectedOutput: ['2'], predictPrompt: '対象日、基準人数、18ちょうどの扱いを整理してから数えます。', tryPrompt: '基準を19へ変え、境界値の扱いで結果がどう変わるか確認します。', indexBase: 0 },
  },
  {
    lessonId: 'A21', exampleId: 'A21-EX1',
    sections: [
      { heading: '表の位置を添字へ写す', paragraphs: ['表の行番号・列番号が1始まりで示されても、配列の添字が0始まりなら、それぞれ1を引いて対応させます。行を表す添字、列を表す添字の順序も確認します。', '例では3行×3列の通行量を二次元配列traffic[row][column]に保存しています。指定された2行目3列目はtraffic[1][2]です。'] },
      { heading: '指定位置と集計対象を照合する', paragraphs: ['指定セルの値を表示し、さらに2行目の合計を求めます。添字を表の見出しに戻して、別の行や列を参照していないか確認しましょう。'] },
    ],
    example: { code: 'traffic = [[2, 4, 3], [5, 1, 6], [7, 2, 4]]\nrow_total = 0\ni を 0 から 2 まで 1 ずつ増やしながら繰り返す:\n｜  row_total = row_total + traffic[1][i]\n表示する(traffic[1][2])\n表示する(row_total)', input: '', expectedOutput: ['6', '12'], predictPrompt: '表の2行目3列目を配列の添字へ変換し、その行の合計も求めましょう。', tryPrompt: '2行目の合計対象を1行目へ変え、添字を表と照合します。', indexBase: 0 },
  },
  {
    lessonId: 'A22', exampleId: 'A22-EX1',
    sections: [
      { heading: '目的の値だけを記録する', paragraphs: ['長いコードを紙で追うとき、すべての一時値を書く必要はありません。求める値に影響する変数、ループ添字、条件判定を選びます。', 'この例で必要な記録はi、現在の最小値minimum、更新の有無です。配列の各要素を読んだときに最小値がどう変わるかを表にします。'] },
      { heading: '更新が起きた行を残す', paragraphs: ['初期値9から始め、値が小さいときだけminimumを更新します。比較対象と更新後の値を書けば、最終値を取り違えずに確認できます。'] },
    ],
    example: { code: 'value[0] = 7\nvalue[1] = 3\nvalue[2] = 5\nminimum = 9\ni を 0 から 2 まで 1 ずつ増やしながら繰り返す:\n｜  もし value[i] < minimum ならば:\n｜  ｜  minimum = value[i]\n表示する(minimum)', input: '', expectedOutput: ['3'], predictPrompt: '各比較で最小値が変わる場合だけを記録し、最後の値を求めましょう。', tryPrompt: '配列を昇順に並べ替え、最小値が更新される回数を比べます。', indexBase: 0 },
  },
  {
    lessonId: 'A23', exampleId: 'A23-EX1',
    sections: [
      { heading: '空欄の前後から役割を決める', paragraphs: ['空欄補充では、直前に何が保存され、直後に何を使うかを見ます。合計を要素ごとに足していく処理なら、更新式は現在の合計と対象要素から作ります。', 'この例は欠席数の合計です。配列値を一つずつ加え、最後に合計から出席数を求めます。'] },
      { heading: '候補式を小さな入力で検算する', paragraphs: ['[1, 0, 2]なら合計は3です。空欄の式がこの結果を作るか、1要素ずつの更新で確かめます。'] },
    ],
    example: { code: 'absent[0] = 1\nabsent[1] = 0\nabsent[2] = 2\ntotal_absent = 0\ni を 0 から 2 まで 1 ずつ増やしながら繰り返す:\n｜  total_absent = total_absent + absent[i]\npresent = 10 - total_absent\n表示する(total_absent)\n表示する(present)', input: '', expectedOutput: ['3', '7'], predictPrompt: '合計の初期値、繰り返し内の更新、最後の利用方法を読みます。', tryPrompt: '配列の1要素を0から3に変え、合計と出席数が逆向きに変わるか確かめます。', indexBase: 0 },
  },
  {
    lessonId: 'A24', exampleId: 'A24-EX1',
    sections: [
      { heading: '境界値で選択肢を減らす', paragraphs: ['複数の候補があるとき、条件が分かれる境界値を入力すると候補を効率よく判定できます。基準と等しい値、基準のすぐ上下を試します。', 'この例は60点以上を合格とする条件です。58、60、61を使うと、不等号の違いを区別できます。'] },
      { heading: '仕様の「以上」をコードと照らす', paragraphs: ['以上は境界値を含むため、60ちょうどで真になります。より大きい条件との違いを実行結果で確かめます。'] },
    ],
    example: { code: 'score[0] = 58\nscore[1] = 60\nscore[2] = 61\npassed = 0\ni を 0 から 2 まで 1 ずつ増やしながら繰り返す:\n｜  もし score[i] >= 60 ならば:\n｜  ｜  passed = passed + 1\n表示する(passed)', input: '', expectedOutput: ['2'], predictPrompt: 'どの入力値が境界そのものかを特定し、合格者数を予測します。', tryPrompt: '>=を>に変えて実行し、境界値が除外されることを確認します。', indexBase: 0 },
  },
  {
    lessonId: 'A25', exampleId: 'A25-EX1',
    sections: [
      { heading: '誤りを反例で示す', paragraphs: ['誤りの判定では、正しい仕様を先に確認し、誤った処理が違う結果を出す入力を探します。一つの反例で「すべての入力で正しい」という主張を崩せます。', '例の誤った探索は、見つからない場合にも最後に調べた位置を返します。探す値が配列にない入力を使うと、-1を返すべき仕様との違いが明らかになります。'] },
      { heading: '誤りの箇所を読む', paragraphs: ['この疑似コードは誤りを含む読み物で、実行器が扱わない構文を含むため実行できません。空欄の初期値が「未発見」を保てず、比較も添字と値を取り違えています。'] },
    ],
    example: { code: '仕様: 見つかった位置を返し、見つからないときは -1 を返す\nvalues = [2, 5, 8]\ntarget = 7\nposition = 0\n各要素について:\n｜  もし position == target ならば:\n｜  ｜  position = 現在の添字\n表示する(position)\n\n検討: 初期値、比較対象、未発見時の結果を確認する', input: '', expectedOutput: [], predictPrompt: 'target=7のとき、仕様上の答えと記述された処理が返す値を比べます。', tryPrompt: 'target=5ならどの誤りが隠れるかを考え、反例の選び方を確認します。', indexBase: 0, executionMode: 'read-only', executionNotice: '誤りを含む疑似コードの読解問題です。ランナーで実行せず、反例を使って検討します。' },
  },
  {
    lessonId: 'A26', exampleId: 'A26-EX1',
    sections: [
      { heading: '初見の処理を仕様から解く', paragraphs: ['知らない変数名や処理が出ても、初期値、更新、停止条件、出力の順に読みます。変数の名前だけで意味を決めず、値の変化から役割を推測します。', 'この例は隣り合う値を比べ、右側が大きい回数を数えます。配列の長さがnなら比較位置は0からn-2までです。'] },
      { heading: 'ループ範囲と結果を独立に確かめる', paragraphs: ['配列[3, 5, 4, 8]では比較は3回で、そのうち2回は右側が大きくなります。ループ範囲を配列端からはみ出さないよう確認します。'] },
    ],
    example: { code: 'value[0] = 3\nvalue[1] = 5\nvalue[2] = 4\nvalue[3] = 8\nrise_count = 0\ni を 0 から 2 まで 1 ずつ増やしながら繰り返す:\n｜  もし value[i + 1] > value[i] ならば:\n｜  ｜  rise_count = rise_count + 1\n表示する(rise_count)', input: '', expectedOutput: ['2'], predictPrompt: '比較する隣接ペアを列挙し、条件成立数を数えます。', tryPrompt: '要素数が1のとき比較回数が0となる範囲の書き方を考えます。', indexBase: 0 },
  },
  {
    lessonId: 'A27', exampleId: 'A27-EX1',
    sections: [
      { heading: '複合問題を分解して解く', paragraphs: ['総合問題は、入力の整理、条件判定、状態更新、出力確認へ分けます。途中で小さな問いを作り、求める量と各変数の意味を固定します。', '例では各日の売上から残高を更新し、残高が0未満にならない範囲で取引を受理します。受理件数と最終残高を別々に求めます。'] },
      { heading: '更新の順序を守る', paragraphs: ['残高を引いてから0未満かを調べ、負になる取引は元に戻して不受理とします。順序を変えると受理判定が変わるため、仕様の手順通りに追います。'] },
    ],
    example: { code: 'balance = 10\naccepted = 0\namount[0] = 6\namount[1] = 5\namount[2] = 3\ni を 0 から 2 まで 1 ずつ増やしながら繰り返す:\n｜  balance = balance - amount[i]\n｜  もし balance >= 0 ならば:\n｜  ｜  accepted = accepted + 1\n｜  そうでなければ:\n｜  ｜  balance = balance + amount[i]\n表示する(accepted)\n表示する(balance)', input: '', expectedOutput: ['2', '1'], predictPrompt: '取引を入力順に処理し、残高不足の取引が取り消される様子を追います。', tryPrompt: '取引順を入れ替え、順序が結果へ影響するか確認します。', indexBase: 0 },
  },
];

export function getLessonContent(lessonId: string) {
  return lessonContents.find((content) => content.lessonId === lessonId);
}
