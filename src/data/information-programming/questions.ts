import type { LessonQuestion } from './types';

export const lessonQuestions: LessonQuestion[] = [
  { id: 'B01-Q1', lessonId: 'B01', prompt: '命令が上から順に実行されるとき、2行目の表示が起きるのはいつですか。', options: ['1行目が実行された後', '1行目より前', '必ず同時'], answerIndex: 0, explanation: 'プログラムは通常、上から順に命令を実行します。1行目の処理が終わってから2行目に進みます。' },
  { id: 'B01-Q2', lessonId: 'B01', prompt: '表示命令を2つ続けたとき、基本の実行順はどれですか。', options: ['書いた順', '後ろの行から', '順番は決まらない'], answerIndex: 0, explanation: '分岐や繰り返しがなければ、書かれた順に実行します。' },
  { id: 'B01-Q3', lessonId: 'B01', prompt: '実行結果を予測するとき、最初にするとよいことは何ですか。', options: ['各行の命令を順番に追う', '最後の行だけ読む', '変数をすべて消す'], answerIndex: 0, explanation: '各行の命令を実行順に追うと、どの値がいつ表示されるかを判断できます。' },
  { id: 'B02-Q1', lessonId: 'B02', prompt: '変数 `点数` に 7 が入っているとき、「点数」は何を表しますか。', options: ['値を取り出すための名前', '必ず7文字の文章', '計算結果そのものだけ'], answerIndex: 0, explanation: '変数名は値を取り出すための名前です。現在入っている値は7です。' },
  { id: 'B02-Q2', lessonId: 'B02', prompt: '`人数 = 4` の後に `表示する(人数)` を実行すると、何が表示されますか。', options: ['4', '人数', '何も表示されない'], answerIndex: 0, explanation: '変数を式の中で使うと、その時点で保存されている値が使われます。' },
  { id: 'B02-Q3', lessonId: 'B02', prompt: '同じ変数へ別の値を代入した後、変数から読めるのはどれですか。', options: ['後から代入した値', '最初の値だけ', '2つの値を自動で足した値'], answerIndex: 0, explanation: '代入によって変数の現在の値が更新されます。' },
  { id: 'B03-Q1', lessonId: 'B03', prompt: '`答え = 9 - 2` では、先に行うのはどれですか。', options: ['右辺を計算する', '左辺と右辺を交換する', '答えを文字として表示する'], answerIndex: 0, explanation: '右辺を評価し、その結果を左辺の変数に保存します。' },
  { id: 'B03-Q2', lessonId: 'B03', prompt: '`x = 5 + 6` の実行後、xに入る値はどれですか。', options: ['11', '56', 'x'], answerIndex: 0, explanation: '右辺の加算結果 11 が変数 x に保存されます。' },
  { id: 'B03-Q3', lessonId: 'B03', prompt: 'この擬似言語の代入記号 `=` の役割はどれですか。', options: ['右辺の結果を左辺に保存する', '左右が常に等しいと比較する', '文字列を連結する'], answerIndex: 0, explanation: 'この表記では `=` は代入です。等しいかどうかの比較とは使い分けます。' },
];

export function getLessonQuestions(lessonId: string) {
  return lessonQuestions.filter((question) => question.lessonId === lessonId);
}
