import type { PublishedLessonContent } from './types';

export const lessonContents: PublishedLessonContent[] = [
  {
    lessonId: 'B01',
    exampleId: 'B01-EX1',
    sections: [
      { heading: 'プログラムは命令の列', paragraphs: ['プログラムは、コンピュータにしてほしいことを順に書いたものです。上から1行ずつ実行し、表示する命令に出会うと、その内容が結果に加わります。', '共通テストのプログラム表記は特定の言語そのものではありません。この練習画面では既存の擬似言語エディタが受け付ける表記を実行します。問題文に独自の約束があるときは、その約束を優先します。'] },
      { heading: '実行前に予測する', paragraphs: ['次の例は、メッセージを2回表示します。実行前に、表示順と行ごとの内容を声に出して予測してみましょう。', '初級では、まず命令を一つずつ追います。途中の値や結果を紙に書くと、読み違いを見つけやすくなります。'] },
    ],
    example: { code: '表示する("準備をします")\n表示する("記録を始めます")', input: '', expectedOutput: ['準備をします', '記録を始めます'], predictPrompt: '2行の命令はどの順番で実行され、何が表示されるでしょうか。', tryPrompt: '2行の間に「確認します」を表示する命令を加えて、実行結果を確かめましょう。', indexBase: 0 },
  },
  {
    lessonId: 'B02',
    exampleId: 'B02-EX1',
    sections: [
      { heading: '名前を付けて値を覚える', paragraphs: ['変数は、値を入れておく名前付きの場所です。たとえば `人数` という名前に 3 を入れると、後の命令で `人数` を使ってその値を取り出せます。', '変数名と値は別のものです。値を変えると、同じ変数名から新しい値が読めます。'] },
      { heading: '値の流れを追う', paragraphs: ['例では最初に `人数` に 3 を入れ、次の行でその値を表示します。実行中の変数欄は、このプログラムが実際に持っている値を表示します。'] },
    ],
    example: { code: '人数 = 3\n表示する(人数)', input: '', expectedOutput: ['3'], predictPrompt: '表示する命令が読む値は、変数名でしょうか、それとも変数に入っている値でしょうか。', tryPrompt: '最初の値を5に変えて実行し、変数欄と表示結果の両方を確認しましょう。', indexBase: 0 },
  },
  {
    lessonId: 'B03',
    exampleId: 'B03-EX1',
    sections: [
      { heading: '代入では右辺を先に計算する', paragraphs: ['代入は、右側の式を計算し、その結果を左側の変数に保存する命令です。`残り = 12 - 4` なら、まず 12 - 4 を計算し、その結果の 8 を `残り` に入れます。', '等号は数学の等式と同じ読み方ではありません。この表記では、左側が保存先、右側が計算する式です。'] },
      { heading: '計算結果を確かめる', paragraphs: ['代入の後で変数を表示すると、計算した結果が保存されたことを確かめられます。右辺に変数がある場合も、右辺を評価してから左辺を更新します。'] },
    ],
    example: { code: '残り = 12 - 4\n表示する(残り)', input: '', expectedOutput: ['8'], predictPrompt: '変数「残り」に保存される値を、表示する前に計算してみましょう。', tryPrompt: '12を自分の好きな数に変え、右辺の計算と保存された値が一致するか確認しましょう。', indexBase: 0 },
  },
];

export function getLessonContent(lessonId: string) {
  return lessonContents.find((content) => content.lessonId === lessonId);
}
