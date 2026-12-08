"use client";

import { useState } from 'react';
import Link from 'next/link';

interface LearningContent {
  slug: string;
  subject: 'math' | 'chemistry' | 'information' | 'english' | 'physics';
  subjectJp: string;
  field: string;
  title: string;
  description: string;
  difficulty: '基礎' | '標準' | '応用';
  type: 'ビジュアル図解' | '実験シミュレータ' | '製法フロー' | '系統分析' | '無限計算ドリル' | 'プログラミング講座';
  link: string;
  practiceLink?: string;
}

const CONTENTS: LearningContent[] = [
  // 数学
  {
    slug: 'trigonometry',
    subject: 'math',
    subjectJp: '数学I・A',
    field: '図形と計量（三角比）',
    title: '三角比（単位円）ビジュアル図解装置',
    description: '角度θの変化に応じて、sin・cos・tan の長さが円の上でリアルタイムに伸び縮みする動的グラフ。',
    difficulty: '基礎',
    type: 'ビジュアル図解',
    link: '/learn/math/trigonometry',
    practiceLink: '/learn/math/trig-identity-drill'
  },
  {
    slug: 'trigonometry-graph',
    subject: 'math',
    subjectJp: '数学II',
    field: '三角関数（グラフの移動）',
    title: '三角関数の平行移動・拡大縮小シミュレーター',
    description: '振幅、周期、平行移動のパラメータを自由に動かし、sin/cos/tanのグラフがどのように変形するかを基本形と重ねて比較学習します。',
    difficulty: '標準',
    type: '実験シミュレータ',
    link: '/learn/math/trigonometry-graph',
    practiceLink: '/learn/math/trigonometry-graph-drill'
  },
  {
    slug: 'unit-circle-complex',
    subject: 'math',
    subjectJp: '数学III',
    field: '複素数平面・極形式',
    title: '単位円と複素数平面の回転・極形式ビジュアル装置',
    description: '単位円上の複素数 z1, z2 を回してその積 z1*z2 をプロットし、複素数の掛け算が「回転と伸縮」を表す幾何学的イメージを定着させます。',
    difficulty: '応用',
    type: 'ビジュアル図解',
    link: '/learn/math/unit-circle-complex',
    practiceLink: '/learn/math/complex-polar-drill'
  },
  {
    slug: 'derivative-graph',
    subject: 'math',
    subjectJp: '数学III',
    field: '微分法（導関数とグラフ）',
    title: '導関数とグラフ・接線の傾きビジュアル装置',
    description: '点を動かしながら、関数の値・導関数・接線の傾きと増減の関係を同時に確認します。',
    difficulty: '基礎',
    type: 'ビジュアル図解',
    link: '/learn/math/derivative-graph',
    practiceLink: '/learn/math/calculus3-differentiation-drill'
  },

  {
    slug: 'conic-sections-visual',
    subject: 'math',
    subjectJp: '数学III',
    field: '式と曲線（円錐曲線）',
    title: '楕円・双曲線・放物線ビジュアル',
    description: '標準形の係数を動かし、曲線の形と焦点・準線・漸近線がどう変わるかを比べます。楕円、双曲線、放物線の各演習へ直接進めます。',
    difficulty: '標準',
    type: 'ビジュアル図解',
    link: '/learn/math/conic-sections-visual',
    practiceLink: '/learn/math/ellipse-drill'
  },
  {
    slug: 'calculus3-limit-visual',
    subject: 'math',
    subjectJp: '数学III',
    field: '極限の直感',
    title: '極限の直感：関数・指数型数列ビジュアル',
    description: 'sin x / x の関数極限と (1+a/n)ⁿ→eᵃ の数列極限を、グラフとスライダーで観察します。',
    difficulty: '標準',
    type: 'ビジュアル図解',
    link: '/learn/math/calculus3-limit-visual',
    practiceLink: '/learn/math/calculus3-limit-drill'
  },
  {
    slug: 'calculus3-derivative-visual',
    subject: 'math',
    subjectJp: '数学III',
    field: '微分法（接線・増減）',
    title: '導関数と接線・増減ビジュアル装置',
    description: '三次関数上の点を動かし、接線の傾き・導関数の符号・増減・極値候補の関係を同時に観察します。',
    difficulty: '標準',
    type: 'ビジュアル図解',
    link: '/learn/math/calculus3-derivative-visual',
    practiceLink: '/learn/math/calculus3-differentiation-drill'
  },
  {
    slug: 'calculus3-integral-visual',
    subject: 'math',
    subjectJp: '数学III',
    field: '積分法（面積）',
    title: '定積分と面積ビジュアル装置',
    description: 'y=x²の下の面積をスライダーで変化させ、積分区間・長方形近似・面積の式を結び付けて理解します。関連する積分ドリルでは基本のべき関数から解法別・ランダムまで練習できます。',
    difficulty: '基礎',
    type: 'ビジュアル図解',
    link: '/learn/math/calculus3-integral-visual',
    practiceLink: '/learn/math/calculus3-integral-drill'
  },
  {
    slug: 'calculus3-volume-visual',
    subject: 'math',
    subjectJp: '数学III',
    field: '積分法（回転体の体積）',
    title: '回転体の体積・断面円板ビジュアル',
    description: 'y=x²の領域をx軸回転し、断面円板の半径・面積と右端円板和、正確な体積の差をスライダーで比較します。同じ条件の個別問題にも挑戦できます。',
    difficulty: '標準',
    type: 'ビジュアル図解',
    link: '/learn/math/calculus3-volume-visual',
    practiceLink: '/learn/math/calculus3-area-volume-drill'
  },
  {
    slug: 'calculus3-curvature-visual',
    subject: 'math',
    subjectJp: '数学III',
    field: '微分法（極値・凹凸・変曲点）',
    title: '凹凸・極値・変曲点ビジュアル装置',
    description: '四次関数上の移動点と接線を見ながら、極大・極小の位置、f′′の符号、変曲点での凹凸の切り替わりを確認します。',
    difficulty: '標準',
    type: 'ビジュアル図解',
    link: '/learn/math/calculus3-curvature-visual',
    practiceLink: '/learn/math/calculus3-curve-analysis-drill'
  },
  {
    slug: 'calculus3-parametric-visual',
    subject: 'math',
    subjectJp: '数学III',
    field: '媒介変数表示',
    title: '媒介変数表示された曲線ビジュアル装置',
    description: '楕円上を動く点の座標と、dx/dt・dy/dtから求める接線の傾きをスライダーで観察します。',
    difficulty: '標準',
    type: 'ビジュアル図解',
    link: '/learn/math/calculus3-parametric-visual',
    practiceLink: '/learn/math/calculus3-differentiation-drill'
  },
  {
    slug: 'calculus3-differential-equation-visual',
    subject: 'math',
    subjectJp: '数学III',
    field: '微分方程式（変数分離・指数成長）',
    title: '微分方程式の傾き場と指数関数の解',
    description: 'dy/dx=ky の傾き場と初期値を通る解曲線を重ね、増加・一定・減少の違いを確認します。',
    difficulty: '標準',
    type: 'ビジュアル図解',
    link: '/learn/math/calculus3-differential-equation-visual',
    practiceLink: '/learn/math/calculus3-differential-equation-drill'
  },
  {
    slug: 'projectile-visual',
    subject: 'physics',
    subjectJp: '物理',
    field: '力学（水平投射・斜方投射）',
    title: '水平投射・斜方投射ビジュアル装置',
    description: '射出角と時刻を変え、水平・鉛直の速度成分、軌道、高さ、到達距離の関係を視覚的に理解します。',
    difficulty: '基礎',
    type: 'ビジュアル図解',
    link: '/learn/physics/projectile-visual',
    practiceLink: '/learn/physics/motion-calculation-drill'
  },
  {
    slug: 'energy-visual',
    subject: 'physics',
    subjectJp: '物理',
    field: '力学（力学的エネルギー）',
    title: '力学的エネルギーの変換ビジュアル',
    description: '落下位置を動かし、位置エネルギーと運動エネルギーの移り変わりと合計保存を図と数値で確認します。',
    difficulty: '基礎',
    type: 'ビジュアル図解',
    link: '/learn/physics/energy-visual',
    practiceLink: '/learn/physics/motion-calculation-drill'
  },
  {
    slug: 'motion-visual',
    subject: 'physics',
    subjectJp: '物理',
    field: '力学（運動）',
    title: '等加速度運動ビジュアル装置',
    description: '時刻スライダーで位置・速度・加速度の変化を同時に観察し、運動方程式の関係を直感的に理解します。',
    difficulty: '基礎',
    type: 'ビジュアル図解',
    link: '/learn/physics/motion-visual',
    practiceLink: '/learn/physics/motion-calculation-drill'
  },
  {
    slug: 'spring-visual',
    subject: 'physics',
    subjectJp: '物理',
    field: '力学（ばねの弾性力・弾性エネルギー）',
    title: 'ばねの伸び・復元力・弾性エネルギービジュアル',
    description: 'ばねを伸ばす・縮める量を変え、復元力 F=−kx の向きと弾性エネルギー U=½kx² がどう変わるかを図とグラフで確認します。',
    difficulty: '基礎',
    type: 'ビジュアル図解',
    link: '/learn/physics/spring-visual',
    practiceLink: '/learn/physics/motion-calculation-drill'
  },
  {
    slug: 'simple-harmonic-visual',
    subject: 'physics',
    subjectJp: '物理',
    field: '力学（単振動）',
    title: 'ばね振り子の単振動ビジュアル',
    description: '位相を動かし、変位・速度・加速度と位置／運動エネルギーの交換を一周期で確認します。質量やばね定数による周期の変化も比較できます。',
    difficulty: '基礎',
    type: 'ビジュアル図解',
    link: '/learn/physics/simple-harmonic-visual',
    practiceLink: '/learn/physics/motion-calculation-drill'
  },
  {
    slug: 'wave-superposition-visual',
    subject: 'physics',
    subjectJp: '物理',
    field: '波動（重ね合わせ・干渉）',
    title: '波の重ね合わせ・干渉ビジュアル',
    description: '位相差を動かし、強め合い・打ち消し合いと合成振幅の変化を波形で確かめます。',
    difficulty: '基礎',
    type: 'ビジュアル図解',
    link: '/learn/physics/wave-superposition-visual',
    practiceLink: '/learn/physics/wave-calculation-drill'
  },
  {
    slug: 'standing-wave-visual',
    subject: 'physics',
    subjectJp: '物理',
    field: '波動（定常波・弦と気柱）',
    title: '定常波・弦と気柱の固有振動',
    description: '弦・両端開管・片端閉管の端の条件を切り替え、節・腹・波長・固有振動数を図で比べます。',
    difficulty: '標準',
    type: 'ビジュアル図解',
    link: '/learn/physics/standing-wave-visual',
    practiceLink: '/learn/physics/standing-wave-drill'
  },
  {
    slug: 'doppler-visual',
    subject: 'physics',
    subjectJp: '物理',
    field: '波動（ドップラー効果）',
    title: 'ドップラー効果・音源と観測者',
    description: '音源と観測者の動く向きを切り替え、波面間隔と観測振動数の変化を図と式で確かめます。',
    difficulty: '標準',
    type: 'ビジュアル図解',
    link: '/learn/physics/doppler-visual',
    practiceLink: '/learn/physics/doppler-drill'
  },
  {
    slug: 'impulse-momentum-visual',
    subject: 'physics',
    subjectJp: '物理',
    field: '力学（運動量・力積）',
    title: '力積と運動量変化のビジュアル',
    description: '質量・初速度・力の向き・作用時間を変え、力と時間のグラフの面積が運動量の変化になる関係を図と数値で確かめます。',
    difficulty: '基礎',
    type: 'ビジュアル図解',
    link: '/learn/physics/impulse-momentum-visual',
    practiceLink: '/learn/physics/motion-calculation-drill'
  },
  {
    slug: 'circular-motion-visual',
    subject: 'physics',
    subjectJp: '物理',
    field: '力学（等速円運動）',
    title: '等速円運動と向心力のビジュアル',
    description: '円周上の位置を動かし、接線方向の速度と中心向きの向心加速度・向心力、周期や角速度を対応づけます。',
    difficulty: '標準',
    type: 'ビジュアル図解',
    link: '/learn/physics/circular-motion-visual',
    practiceLink: '/learn/physics/motion-calculation-drill'
  },
  {
    slug: 'mole-concept-visual',
    subject: 'chemistry',
    subjectJp: '化学',
    field: '物質量・粒子数・質量・組成・気体',
    title: 'モルの正体：粒子数・質量・組成・気体体積をつなぐ',
    description: '物質量を動かし、粒子数・モル質量・元素別の質量割合・標準状態のモル体積を模式図と計算値で確認します。',
    difficulty: '基礎',
    type: 'ビジュアル図解',
    link: '/learn/chemistry/mole-concept-visual',
    practiceLink: '/learn/chemistry/mole-calculation-drill'
  },
  {
    slug: 'ideal-gas-visual',
    subject: 'chemistry',
    subjectJp: '化学',
    field: '気体（状態方程式）',
    title: '理想気体の状態方程式 PV=nRT',
    description: '物質量・圧力・絶対温度を動かし、状態方程式から求めた体積をピストン図で確かめます。気体の物質量と体積は個別／ランダム演習で練習できます。',
    difficulty: '基礎',
    type: 'ビジュアル図解',
    link: '/learn/chemistry/ideal-gas-visual',
    practiceLink: '/learn/chemistry/mole-calculation-drill'
  },
  {
    slug: 'concentration-visual',
    subject: 'chemistry',
    subjectJp: '化学',
    field: '物質量・溶液',
    title: 'モル濃度・希釈ビジュアル装置',
    description: '体積スライダーで物質量を一定にした希釈を再現し、モル濃度 c=n/V の変化を観察します。',
    difficulty: '基礎',
    type: 'ビジュアル図解',
    link: '/learn/chemistry/concentration-visual',
    practiceLink: '/learn/chemistry/mole-calculation-drill'
  },
  {
    slug: 'stoichiometry-visual',
    subject: 'chemistry',
    subjectJp: '化学',
    field: '化学反応と反応量比',
    title: '制限試薬・過剰試薬ビジュアルシミュレーター',
    description: '反応物の物質量を動かし、係数比から制限試薬・生成物の最大量・反応後の残量を図で確かめます。',
    difficulty: '基礎',
    type: '実験シミュレータ',
    link: '/learn/chemistry/stoichiometry-visual',
    practiceLink: '/learn/chemistry/mole-calculation-drill'
  },

  // 化学基礎・化学（新設含む）
  {
    slug: 'inorganic-colors',
    subject: 'chemistry',
    subjectJp: '化学',
    field: '無機化学（物質の色）',
    title: '無機物質の色と沈殿・イオン反応シミュレーター',
    description: '金属イオンの水溶液に各種試薬（過剰添加を含む）を加えた際の、沈殿生成や錯イオン形成に伴う試験管内の色変化を再現します。',
    difficulty: '基礎',
    type: '実験シミュレータ',
    link: '/learn/chemistry/inorganic-colors',
    practiceLink: '/learn/chemistry/inorganic-colors-drill'
  },
  {
    slug: 'reaction-safety',
    subject: 'chemistry',
    subjectJp: '化学基礎・化学',
    field: '化学反応と熱（安全学習）',
    title: '急激な化学反応と安全対策学習まとめ',
    description: 'アルカリ金属の水との反応エネルギー図や、ニトロセルロースの硝酸エステル化度と燃焼速度の違いなど、反応の危険性と取扱安全を体系的に整理。',
    difficulty: '標準',
    type: 'ビジュアル図解',
    link: '/learn/chemistry/reaction-safety'
  },
  {
    slug: 'organic-3d',
    subject: 'chemistry',
    subjectJp: '化学',
    field: '有機化学（立体構造）',
    title: '有機・高分子3D分子モデルビューア（立体構造）',
    description: 'メタン・ベンゼンなどの基本分子、シクロヘキサンの椅子型・舟型、シス・トランス異性体を3次元で回転・観察できます。',
    difficulty: '標準',
    type: 'ビジュアル図解',
    link: '/learn/chemistry/organic-3d',
    practiceLink: '/learn/chemistry/organic-structure-drill'
  },
  // 化学基礎・化学（新設含む）
  {
    slug: 'flame-reaction',
    subject: 'chemistry',
    subjectJp: '化学基礎',
    field: '無機化学（元素の確認）',
    title: '炎色反応ビジュアルシミュレーター',
    description: '試薬をバーナーへ投入して、炎色の変化を視覚的に観察。有名なゴロ合わせと要点の解説メモ。',
    difficulty: '基礎',
    type: '実験シミュレータ',
    link: '/learn/chemistry/flame-reaction',
    practiceLink: '/learn/chemistry/flame-reaction-drill'
  },
  {
    slug: 'gas-collection',
    subject: 'chemistry',
    subjectJp: '化学基礎',
    field: '無機化学（気体の性質）',
    title: '気体の発生装置と捕集法図解',
    description: '水上置換・上方置換・下方置換の集気ビンの向きや発生装置の形を、気体ごとの特性と共に対比学習します。',
    difficulty: '基礎',
    type: 'ビジュアル図解',
    link: '/learn/chemistry/gas-collection',
    practiceLink: '/learn/chemistry/gas-collection-drill'
  },
  {
    slug: 'crystal-lattice',
    subject: 'chemistry',
    subjectJp: '化学',
    field: '物質の構造（結晶）',
    title: '固体の結晶格子モデルと計算法',
    description: '体心立方格子・面心立方格子の原子の配置と、格子定数a・原子半径rの関係式を断面図から視覚的に理解します。',
    difficulty: '基礎',
    type: 'ビジュアル図解',
    link: '/learn/chemistry/crystal-lattice',
    practiceLink: '/learn/chemistry/crystal-lattice-drill'
  },
  {
    slug: 'acid-base',
    subject: 'chemistry',
    subjectJp: '化学基礎',
    field: '酸と塩基（中和反応）',
    title: '酸塩基指示薬・pH色変化シミュレーター',
    description: 'pHスライダーを動かし、フェノールフタレインなどの指示薬の色の変化と、中和点の特性を理解します。',
    difficulty: '基礎',
    type: '実験シミュレータ',
    link: '/learn/chemistry/acid-base',
    practiceLink: '/learn/chemistry/titration-drill'
  },
  {
    slug: 'weak-electrolyte-visual',
    subject: 'chemistry',
    subjectJp: '化学',
    field: '酸と塩基（電離平衡）',
    title: '弱酸・弱塩基の電離平衡ビジュアル',
    description: '初濃度と電離定数を動かし、平衡時の電離度・粒子の割合・pHがどう変わるかをグラフと模型で確認します。',
    difficulty: '標準',
    type: 'ビジュアル図解',
    link: '/learn/chemistry/weak-electrolyte-visual',
    practiceLink: '/learn/chemistry/mole-calculation-drill'
  },
  {
    slug: 'titration-drill',
    subject: 'chemistry',
    subjectJp: '化学',
    field: '酸と塩基（中和滴定）',
    title: '中和滴定・濃度計算ドリル',
    description: '酸・塩基の価数と反応係数比を個別練習し、実戦モードでは全パターンを混ぜて酸の濃度を求めます。',
    difficulty: '基礎',
    type: '無限計算ドリル',
    link: '/learn/chemistry/titration-drill'
  },
  {
    slug: 'titration-visual',
    subject: 'chemistry',
    subjectJp: '化学',
    field: '酸と塩基（中和滴定）',
    title: '中和滴定とpH変化ビジュアル',
    description: '滴下量スライダーで強酸・強塩基のpH曲線、中和点、フェノールフタレインの変色域を対応づけて観察します。',
    difficulty: '基礎',
    type: 'ビジュアル図解',
    link: '/learn/chemistry/titration-visual',
    practiceLink: '/learn/chemistry/titration-drill'
  },
  {
    slug: 'metal-ion',
    subject: 'chemistry',
    subjectJp: '化学',
    field: '無機化学（金属イオン）',
    title: '金属イオンの系統分析・沈殿分離フロー',
    description: '金属イオンを含む混合水溶液に各試薬を加えた際の、沈殿物の析出フローと沈殿色をシミュレートします。',
    difficulty: '標準',
    type: '系統分析',
    link: '/learn/chemistry/metal-ion',
    practiceLink: '/learn/chemistry/metal-ion-drill'
  },
  {
    slug: 'organic-separation',
    subject: 'chemistry',
    subjectJp: '化学',
    field: '有機化学（芳香族の分離）',
    title: '有機化合物の系統分離シミュレーター',
    description: 'アニリン・安息香酸・フェノール等の混合物を、分液漏斗での水層・エーテル層への移動変化で視覚化します。',
    difficulty: '標準',
    type: '系統分析',
    link: '/learn/chemistry/organic-separation',
    practiceLink: '/learn/chemistry/organic-separation-drill'
  },
  {
    slug: 'industrial-process',
    subject: 'chemistry',
    subjectJp: '化学',
    field: '無機工業化学（製法）',
    title: '無機工業化学の製造プロセスフロー図',
    description: '接触法・オストワルト法・アンモニアソーダ法の製造ラインの流れと、必要な化学反応式・触媒を整理します。',
    difficulty: '標準',
    type: '製法フロー',
    link: '/learn/chemistry/industrial-process',
    practiceLink: '/learn/chemistry/industrial-process-drill'
  },
  {
    slug: 'phase-diagram',
    subject: 'chemistry',
    subjectJp: '化学',
    field: '物質の状態（状態変化）',
    title: '水と二酸化炭素の状態図対比',
    description: '温度・圧力の変化による気体・液体・固体の状態境界グラフ。三重点や超臨界流体などの重要ワード解説。',
    difficulty: '応用',
    type: 'ビジュアル図解',
    link: '/learn/chemistry/phase-diagram',
    practiceLink: '/learn/chemistry/phase-diagram-drill'
  },
  // 物理
  {
    slug: 'ac-circuit',
    subject: 'physics',
    subjectJp: '物理',
    field: '電磁気（交流回路）',
    title: '交流回路とインピーダンス位相ずれシミュレーター',
    description: 'RLC直列回路のパラメータを変更し、電圧と電流の位相の「遅れ・進み」を回転ベクトル図（フェーザ）と合成波形グラフで動的に検証します。',
    difficulty: '応用',
    type: '実験シミュレータ',
    link: '/learn/physics/ac-circuit',
    practiceLink: '/learn/physics/ac-circuit-drill'
  },
  // 情報
  {
    slug: 'information-programming',
    subject: 'information',
    subjectJp: '情報I',
    field: 'プログラミング講座',
    title: '共通テスト情報Ⅰ プログラミング講座',
    description: '初級・中級・上級に分けて、問題文の読解から擬似言語のトレースまで段階的に学びます。',
    difficulty: '基礎',
    type: 'プログラミング講座',
    link: '/learn/information/programming'
  },
  {
    slug: 'pseudo-lang',
    subject: 'information',
    subjectJp: '情報I',
    field: 'プログラミング（擬似言語）',
    title: '共通テスト擬似言語コードエディタ',
    description: '共通テスト「情報I」で採用されている擬似言語（新DNCL）コードをブラウザ上で実行しデバッグできます。',
    difficulty: '応用',
    type: '実験シミュレータ',
    link: '/learn/information/pseudo-lang'
  },
  {
    slug: 'number-representation-visual',
    subject: 'information',
    subjectJp: '情報I',
    field: '2進数・デジタル表現',
    title: '2進数と2の補数ビジュアル',
    description: '4〜16ビットを一つずつ切り替え、符号なしと2の補数で表現範囲・値・各ビットの重みがどう変わるかを体験できます。',
    difficulty: '基礎',
    type: 'ビジュアル図解',
    link: '/learn/information/number-representation-visual',
    practiceLink: '/learn/information/number-representation-drill'
  },
  {
    slug: 'pcm-sampling-visual',
    subject: 'information',
    subjectJp: '情報I',
    field: '音声のデジタル化・データ量',
    title: '標本化とPCMデータ量シミュレーター',
    description: '標本化周波数・量子化ビット数・チャンネル数・記録時間を切り替え、音声データ量の変化を波形の概念図と計算式で確認します。',
    difficulty: '基礎',
    type: 'ビジュアル図解',
    link: '/learn/information/pcm-sampling-visual',
    practiceLink: '/learn/information/calculation-drill'
  }
];

export default function LearnPortalPage() {
  const [selectedSubject, setSelectedSubject] = useState<string>('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('all');

  const filteredContents = CONTENTS.filter(c => {
    const matchSubject = selectedSubject === 'all'
      || (selectedSubject === 'math3' ? c.subjectJp === '数学III' : c.subject === selectedSubject);
    const matchDifficulty = selectedDifficulty === 'all' || c.difficulty === selectedDifficulty;
    return matchSubject && matchDifficulty;
  });

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-6 text-slate-800 font-sans text-xs">
      
      {/* ページタイトル */}
      <div className="border-b border-gray-300 pb-2">
        <h1 className="text-xl md:text-2xl font-bold text-slate-900">
          学習教材の一覧ポータル
        </h1>
        <p className="text-xs text-gray-500 mt-1">
          受験に必要な公式や理科の実験現象を、Webブラウザ上でシミュレーションして学習します。
        </p>
      </div>

      {/* 検索・フィルターエリア */}
      <div className="border border-gray-300 bg-gray-50 p-4 flex flex-col md:flex-row gap-6 text-xs">
        
        {/* 科目フィルター */}
        <div className="space-y-1.5">
          <span className="font-bold text-slate-700 block">■ 科目で絞り込む</span>
          <div className="flex flex-wrap gap-1.5">
            {[
              { id: 'all', name: 'すべての科目' },
              { id: 'math', name: '数学' },
              { id: 'math3', name: '数学III' },
              { id: 'chemistry', name: '化学' },
              { id: 'physics', name: '物理' },
              { id: 'information', name: '情報I' }
            ].map(sub => (
              <button
                key={sub.id}
                type="button"
                aria-pressed={selectedSubject === sub.id}
                onClick={() => setSelectedSubject(sub.id)}
                className={`retro-btn-classic ${selectedSubject === sub.id ? 'bg-[#cbd5e1] font-bold' : ''}`}
              >
                {sub.name}
              </button>
            ))}
          </div>
        </div>

        {/* 難易度フィルター */}
        <div className="space-y-1.5">
          <span className="font-bold text-slate-700 block">■ 難易度で絞り込む</span>
          <div className="flex gap-1.5">
            {[
              { id: 'all', name: 'すべて' },
              { id: '基礎', name: '基礎' },
              { id: '標準', name: '標準' },
              { id: '応用', name: '応用' }
            ].map(diff => (
              <button
                key={diff.id}
                type="button"
                aria-pressed={selectedDifficulty === diff.id}
                onClick={() => setSelectedDifficulty(diff.id)}
                className={`retro-btn-classic ${selectedDifficulty === diff.id ? 'bg-[#cbd5e1] font-bold' : ''}`}
              >
                {diff.name}
              </button>
            ))}
          </div>
        </div>

      </div>

      <p className="text-slate-500" aria-live="polite">表示中：{filteredContents.length}件</p>

      {/* 教材一覧 (デスクトップ版テーブル) */}
      <div className="hidden md:block border border-gray-300 overflow-x-auto">
        <table className="classic-table text-xs">
          <thead>
            <tr>
              <th className="w-24">科目</th>
              <th className="w-36">分野</th>
              <th className="w-24">タイプ</th>
              <th className="w-16">難易度</th>
              <th>教材タイトル・内容説明</th>
              <th className="w-28">操作</th>
            </tr>
          </thead>
          <tbody>
            {filteredContents.map(c => (
              <tr key={c.slug} className="hover:bg-gray-50/50">
                <td className="text-center font-bold text-slate-700">{c.subjectJp}</td>
                <td className="text-slate-600">{c.field}</td>
                <td className="text-center text-gray-500">{c.type}</td>
                <td className="text-center">
                  <span className={`px-1.5 py-0.5 rounded text-[10px] ${c.difficulty === '基礎' ? 'bg-emerald-50 text-emerald-800 border border-emerald-200' : c.difficulty === '標準' ? 'bg-blue-50 text-blue-800 border border-blue-200' : 'bg-amber-50 text-amber-800 border border-amber-200'}`}>
                    {c.difficulty}
                  </span>
                </td>
                <td className="text-left space-y-1">
                  <div className="font-bold text-slate-800">{c.title}</div>
                  <div className="text-gray-500 text-[11px] leading-relaxed">{c.description}</div>
                </td>
                <td className="text-center">
                  <div className="flex flex-col items-center gap-1">
                    <Link href={c.link} className="retro-btn-classic font-bold">開く ➔</Link>
                    {c.practiceLink && <Link href={c.practiceLink} className="text-blue-700 underline underline-offset-2">関連演習</Link>}
                  </div>
                </td>
              </tr>
            ))}
            {filteredContents.length === 0 && (
              <tr>
                <td colSpan={6} className="text-center py-12 text-gray-400 italic">
                  該当する学習教材がありません。
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* 教材一覧 (スマホ版カード) */}
      <div className="md:hidden space-y-4">
        {filteredContents.map(c => (
          <div key={c.slug} className="retro-box p-4 bg-white space-y-3 relative">
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="font-bold text-slate-700 bg-gray-100 px-2 py-0.5 rounded text-xs border border-gray-300">
                {c.subjectJp}
              </span>
              <span className="text-xs text-slate-600 font-bold bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
                {c.field}
              </span>
              <span className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${c.difficulty === '基礎' ? 'bg-emerald-50 text-emerald-800 border border-emerald-200' : c.difficulty === '標準' ? 'bg-blue-50 text-blue-800 border border-blue-200' : 'bg-amber-50 text-amber-800 border border-amber-200'}`}>
                {c.difficulty}
              </span>
              <span className="text-[10px] text-gray-500 font-bold border px-1.5 py-0.5 rounded">
                {c.type}
              </span>
            </div>
            
            <div>
              <div className="font-bold text-slate-900 text-sm mb-1">{c.title}</div>
              <div className="text-gray-500 text-xs leading-relaxed">{c.description}</div>
            </div>

            <div className="pt-2 border-t border-gray-100 flex justify-end">
              <div className="flex items-center gap-3">
                {c.practiceLink && <Link href={c.practiceLink} className="text-blue-700 underline underline-offset-2">関連演習</Link>}
                <Link href={c.link} className="retro-btn-classic font-bold text-xs px-4">開く ➔</Link>
              </div>
            </div>
          </div>
        ))}
        {filteredContents.length === 0 && (
          <div className="text-center py-12 text-gray-400 italic bg-gray-50 border border-gray-200 rounded">
            該当する学習教材がありません。
          </div>
        )}
      </div>

    </div>
  );
}
