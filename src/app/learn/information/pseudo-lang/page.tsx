"use client";

import { useState, useRef, UIEvent, type KeyboardEvent } from "react";
import Link from "next/link";

import { TEMPLATES, TEMPLATE_OPTIONS } from "@/src/data/pseudo-lang";
import { createPseudoLangRunner, MAX_PSEUDO_CODE_CHARACTERS, MAX_PSEUDO_CODE_LINES, MAX_PROGRAM_INPUT_CHARACTERS } from "@/src/lib/pseudoLangRunner";
import { editIndentationSelection } from "@/src/lib/pseudoLangEditor";

export default function PseudoLangPage() {
  const initialTmpl = TEMPLATES["exam_binary_search"];
  const [code, setCode] = useState<string>(typeof initialTmpl === 'string' ? initialTmpl : initialTmpl.code);
  const [programInput, setProgramInput] = useState('');
  const [output, setOutput] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);
  
  const [isDebugging, setIsDebugging] = useState(false);
  const [currentLine, setCurrentLine] = useState<number | null>(null);
  const [variables, setVariables] = useState<Record<string, unknown>>({});
  const [isOneBased, setIsOneBased] = useState<boolean>(typeof initialTmpl !== 'string' && initialTmpl.isOneBased ? true : false);
  const [selectedTemplate, setSelectedTemplate] = useState('exam_binary_search');

  const formatArrayValue = (value: unknown[], ancestors = new WeakSet<object>(), depth = 0): string => {
    if (depth >= 8) return '[…]';
    if (ancestors.has(value)) return '[循環参照]';
    ancestors.add(value);
    const visibleValues = isOneBased ? value.slice(1) : value;
    const shownValues = visibleValues.slice(0, 100);
    const formatted = `[${shownValues.map((item, index) => `${isOneBased ? index + 1 : index}: ${Array.isArray(item) ? formatArrayValue(item, ancestors, depth + 1) : String(item)}`).join(', ')}${visibleValues.length > shownValues.length ? ', …' : ''}]`;
    ancestors.delete(value);
    return formatted;
  };

  
  const generatorRef = useRef<Generator | null>(null);
  const outputBufferRef = useRef<string[]>([]);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const lineNumRef = useRef<HTMLDivElement>(null);

  const handleScroll = (e: UIEvent<HTMLTextAreaElement>) => {
    if (lineNumRef.current) {
      lineNumRef.current.scrollTop = e.currentTarget.scrollTop;
    }
  };

  const handleTemplateChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const nextTemplate = e.target.value;
    const tmpl = TEMPLATES[nextTemplate];
    setSelectedTemplate(nextTemplate);
    setCode(typeof tmpl === 'string' ? tmpl : tmpl.code);
    setProgramInput(e.target.value === 'exam_2025_tsuishi_fig2' ? '1, 1, 1, 400' : e.target.value === 'exam_2025_tsuishi_fig5' ? 'かん' : '');
    if (typeof tmpl !== 'string' && tmpl.isOneBased !== undefined) {
      setIsOneBased(tmpl.isOneBased);
    } else {
      setIsOneBased(false);
    }
    resetState();
  };

  const insertText = (insertStr: string) => {
    if (isDebugging) return;
    const textarea = textareaRef.current;
    if (!textarea) return;
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const newCode = code.substring(0, start) + insertStr + code.substring(end);
    if (!updateCode(newCode)) return;
    setTimeout(() => {
      textarea.selectionStart = textarea.selectionEnd = start + insertStr.length;
      textarea.focus();
    }, 0);
  };

  const handleEditorKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key !== 'Tab') return;
    event.preventDefault();

    const textarea = event.currentTarget;
    const edit = editIndentationSelection(code, textarea.selectionStart, textarea.selectionEnd, event.shiftKey);
    if (!edit.changed || !updateCode(edit.code)) return;
    setTimeout(() => {
      textarea.setSelectionRange(edit.selectionStart, edit.selectionEnd);
      textarea.focus();
    }, 0);
  };

  const resetState = () => {
    outputBufferRef.current = [];
    setOutput([]);
    setError(null);
    setVariables({});
    setCurrentLine(null);
    setIsDebugging(false);
    generatorRef.current = null;
  };

  const updateCode = (nextCode: string) => {
    const lineCount = nextCode.split('\n').length;
    if (nextCode.length > MAX_PSEUDO_CODE_CHARACTERS || lineCount > MAX_PSEUDO_CODE_LINES) {
      resetState();
      setError(nextCode.length > MAX_PSEUDO_CODE_CHARACTERS
        ? `プログラムは${MAX_PSEUDO_CODE_CHARACTERS}文字以内にしてください。`
        : `プログラムは${MAX_PSEUDO_CODE_LINES}行以内にしてください。`);
      return false;
    }
    setCode(nextCode);
    resetState();
    return true;
  };

  const createRunner = () => createPseudoLangRunner(code, programInput, isOneBased, outputBufferRef);
  const handleRunAll = () => {
    resetState();
    try {
      const gen = createRunner();
      let res = gen.next();
      while (!res.done) {
        res = gen.next();
      }
      setOutput([...outputBufferRef.current]);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (err: any) {
      setOutput([...outputBufferRef.current]);
      generatorRef.current = null;
      setError(`プログラムを実行できませんでした: ${err.message}`);
    }
  };

  const handleStartDebug = () => {
    resetState();
    try {
      const gen = createRunner();
      generatorRef.current = gen;
      setIsDebugging(true);
      handleNextStep(gen);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (err: any) {
      setError(`デバッグを開始できませんでした: ${err.message}`);
    }
  };

  const handleNextStep = (overrideGen?: Generator) => {
    const gen = overrideGen || generatorRef.current;
    if (!gen) return;

    try {
      const res = gen.next();
      if (res.done) {
        setOutput([...outputBufferRef.current]);
        setIsDebugging(false);
        generatorRef.current = null;
        setCurrentLine(null);
      } else {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const val = res.value as any;
        setCurrentLine(val.line);
        setVariables(val.getVars());
        setOutput([...outputBufferRef.current]);
      }
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (err: any) {
      setOutput([...outputBufferRef.current]);
      generatorRef.current = null;
      setError(`実行エラー: ${err.message}`);
      setIsDebugging(false);
    }
  };

  return (
    <main className="max-w-6xl mx-auto px-4 py-8 text-slate-800 font-sans text-xs">
      
      {/* ページヘッダー */}
      <div className="mb-8">
        <nav aria-label="パンくずリスト" className="text-xs text-gray-500 mb-2">
          <Link href="/" className="hover:underline">トップ</Link> <span aria-hidden="true">›</span> <Link href="/learn" className="hover:underline">学習室</Link> <span aria-hidden="true">›</span> 情報I
        </nav>
        <h1 className="text-xl md:text-2xl font-bold border-b border-gray-300 pb-2 my-3">
          共通テスト擬似言語（DNCL）エディタ
        </h1>
        <p className="text-gray-500 mb-6">
          大学入学共通テスト「情報I」で出題されるPython風の擬似言語コードを、ブラウザ上で実際に書いて実行・一行ずつデバッグできます。
        </p>
      </div>

      <section aria-label="プログラムの設定" className="retro-box !bg-slate-50 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 items-start gap-3 mb-5">
        <div className="flex items-center gap-2 bg-white px-3 py-2 border border-slate-400 text-xs w-full">
          <label htmlFor="pseudo-lang-template" className="text-gray-600 font-semibold">プリセット読み込み:</label>
          <select 
            id="pseudo-lang-template"
            value={selectedTemplate}
            onChange={handleTemplateChange}
            disabled={isDebugging}
            className="min-w-0 bg-white border border-slate-500 p-1 focus:outline-blue-600 disabled:opacity-50 text-blue-800 cursor-pointer font-medium"
          >
            {TEMPLATE_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
        <div className="flex items-center gap-2 bg-white px-3 py-2 border border-slate-400 text-xs w-full">
          <label className="flex items-center gap-1.5 cursor-pointer text-gray-700 font-medium">
            <input 
              type="checkbox" 
              checked={isOneBased} 
              onChange={(e) => { setIsOneBased(e.target.checked); resetState(); }}
              disabled={isDebugging}
              className="w-4 h-4 text-indigo-600 border-gray-300 focus:ring-indigo-500 rounded"
            />
            配列の要素番号を1から始める
          </label>
        </div>
        <label className="min-w-0 bg-white px-3 py-2 border border-slate-400 text-xs">
          <span className="block text-gray-600 font-semibold mb-1">プログラムへの入力（カンマ / 改行区切り）</span>
          <textarea
            rows={2}
            aria-label="プログラムへの入力"
            maxLength={MAX_PROGRAM_INPUT_CHARACTERS}
            value={programInput}
            onChange={event => { setProgramInput(event.target.value); resetState(); }}
            disabled={isDebugging}
            placeholder={'例: 1, 1, 1, 400\nまたは1行ずつ入力'}
            className="retro-input w-full resize-y font-mono disabled:bg-gray-100"
          />
          <span className="block text-[10px] text-gray-500 mt-1">入力を求める箇所に、左から順番に値を渡します。カンマを含む文字列や空文字は &quot;Smith, John&quot;、&quot;&quot; のように二重引用符で囲みます。</span>
        </label>
      </section>

      <div className="flex flex-col lg:flex-row gap-6">
        
        {/* 左側：エディタ */}
        <div className="flex flex-col flex-1 min-w-0">
          <div className="flex flex-col md:flex-row justify-between md:items-center gap-3 mb-3">
            <div className="flex flex-wrap gap-1.5">
              {!isDebugging && (
                <>
                  <button type="button" onClick={() => insertText(" = ")} className="retro-btn-classic">= 代入</button>
                  <button type="button" onClick={() => insertText("表示する(\"\")\n")} className="retro-btn-classic">表示する()</button>
                  <button type="button" onClick={() => insertText("もし  ならば:\n｜  \n")} className="retro-btn-classic">もし〜ならば:</button>
                  <button type="button" onClick={() => insertText("を  から  まで  ずつ増やしながら繰り返す:\n｜  \n")} className="retro-btn-classic">for文</button>
                  <button type="button" onClick={() => insertText("の間繰り返す:\n｜  \n")} className="retro-btn-classic">while文</button>
                </>
              )}
            </div>

            <div className="flex gap-2 shrink-0 justify-end">
              {!isDebugging ? (
                <>
                  <button type="button" onClick={handleRunAll} className="retro-btn-classic !bg-blue-100 !border-blue-400 !text-blue-900 !font-bold">
                    ▶ 実行
                  </button>
                  <button type="button" onClick={handleStartDebug} className="retro-btn-classic !bg-amber-100 !border-amber-400 !text-amber-900 !font-bold">
                    🐞 デバッグ
                  </button>
                </>
              ) : (
                <>
                  <button type="button" onClick={() => handleNextStep()} className="retro-btn-classic !bg-amber-100 !border-amber-400 !text-amber-900 !font-bold">
                    ⏭ 1ステップ進む
                  </button>
                  <button type="button" onClick={resetState} className="retro-btn-classic !bg-red-100 !border-red-400 !text-red-900 !font-bold">
                    ⏹ 終了
                  </button>
                </>
              )}
            </div>
          </div>

          <section aria-label="コードエディタ" className="retro-box flex flex-col h-[420px] sm:h-[520px] p-0 overflow-hidden">
            <div className="h-10 bg-slate-100 border-b border-slate-400 flex items-center px-4 justify-between select-none">
              <span className="text-slate-700 text-xs font-bold">擬似言語コード</span>
              <span className="text-slate-500 text-xs font-mono">editor.dncl</span>
            </div>

            <div className="flex flex-grow min-h-0 min-w-0 relative font-mono text-sm sm:text-base transition-colors">
              {isDebugging ? (
                <div className="w-full h-full overflow-auto editor-scrollbar py-2 text-slate-800" style={{ lineHeight: '1.6' }}>
                  {code.split('\n').map((line, i) => (
                    <div 
                      key={i} 
                      className={`flex px-2 ${currentLine === i ? 'bg-blue-100 border-l-4 border-blue-500 text-slate-900 font-bold' : 'border-l-4 border-transparent'}`}
                    >
                      <span className="w-8 flex-none text-right mr-4 text-slate-500 select-none">{i + 1}</span>
                      <span className="whitespace-pre flex-grow">{line || ' '}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <>
                  <div 
                    ref={lineNumRef} 
                    className="w-12 flex-none bg-slate-50 text-slate-500 py-4 pr-3 text-right whitespace-pre select-none overflow-hidden border-r border-slate-300"
                    style={{ lineHeight: '1.6' }}
                  >
                    {code.split('\n').map((_, i) => i + 1).join('\n')}
                  </div>
                  <textarea
                    ref={textareaRef}
                    aria-label="擬似言語コード"
                    maxLength={MAX_PSEUDO_CODE_CHARACTERS}
                    value={code}
                    onChange={(e) => { updateCode(e.target.value); }}
                    onKeyDown={handleEditorKeyDown}
                    onScroll={handleScroll}
                    className="flex-grow min-h-0 min-w-0 bg-white text-slate-800 p-4 outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-500 resize-none whitespace-pre overflow-auto editor-scrollbar caret-blue-600"
                    style={{ lineHeight: '1.6' }}
                    placeholder="ここに擬似言語コードを入力してください..."
                    spellCheck="false"
                  />
                </>
              )}
            </div>
          </section>
        </div>

        {/* 右側：変数モニターと実行出力 */}
        <div className="flex flex-col w-full lg:w-[35%] gap-4 min-w-0 mt-2 lg:mt-0">
          
          {/* 変数モニター */}
          <section aria-label="変数モニター" className="flex flex-col min-h-[210px] h-[250px]">
            <h2 className="flex items-center gap-2 mb-2 px-1 text-gray-700 text-sm font-semibold">
              <span className={`w-2 h-2 rounded-full ${isDebugging ? 'bg-amber-500 animate-pulse' : 'bg-gray-300'}`}></span> 
              <span>変数モニター（リアルタイム値）</span>
            </h2>
            <div className="retro-box flex-grow min-h-0 overflow-y-auto editor-scrollbar p-0">
              {Object.keys(variables).length === 0 ? (
                <div className="flex h-full items-center justify-center text-gray-400 text-xs p-4 text-center leading-normal">
                  {isDebugging ? 'スコープ内に有効な変数がありません' : 'デバッグ（ステップ実行）を開始すると変数の値がリアルタイムで追跡できます'}
                </div>
              ) : (
                <table className="classic-table w-full text-left text-xs table-fixed">
                  <thead className="bg-gray-50 border-b border-gray-200 sticky top-0 z-10 font-medium">
                    <tr>
                      <th className="py-2.5 px-4 text-gray-600 w-[45%] font-medium">変数名</th>
                      <th className="py-2.5 px-4 text-gray-600 w-[55%] font-medium">値</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 font-mono">
                    {Object.entries(variables).map(([key, val]) => (
                      <tr key={key} className="hover:bg-gray-50 transition-colors">
                        <td className="py-2.5 px-4 text-indigo-600 truncate" title={key}>{key}</td>
                        <td className="py-2.5 px-4 text-gray-800 truncate" title={Array.isArray(val) ? formatArrayValue(val) : JSON.stringify(val)}>
                          {Array.isArray(val) ? (
                            <span className="text-purple-600">{formatArrayValue(val)}</span>
                          ) : typeof val === 'number' ? (
                        <span className="text-amber-800">{val}</span>
                          ) : typeof val === 'boolean' ? (
                        <span className="text-teal-700">{val ? '真' : '偽'}</span>
                          ) : (
                        <span className="text-emerald-700">&quot;{String(val)}&quot;</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </section>

          {/* 実行ターミナル */}
          <section aria-label="ターミナル出力" className="flex flex-col min-h-[210px] h-[250px]">
            <h2 className="flex items-center gap-2 mb-2 px-1 text-gray-700 text-sm font-semibold">
              <span>🖥️ ターミナル出力（表示画面）</span>
            </h2>
            <div className="flex-grow p-4 font-mono text-xs bg-white text-slate-800 border border-slate-300 overflow-y-auto editor-scrollbar leading-relaxed">
              {error && <div role="alert" className="text-red-700 whitespace-pre-wrap break-all mb-3">{error}</div>}
              {output.length === 0 && !error && <div className="text-slate-500 italic">実行結果がここに表示されます...</div>}
              <div aria-live="polite" aria-relevant="additions text">
                {output.map((line, index) => (
                  <div key={index} className="mb-1 whitespace-pre-wrap break-all">
                    <span className="text-blue-700 mr-2">❯</span>{line}
                  </div>
                ))}
              </div>
            </div>
          </section>
          
        </div>

      </div>

    </main>
  );
}
