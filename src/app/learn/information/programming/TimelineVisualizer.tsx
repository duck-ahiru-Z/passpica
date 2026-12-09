import { deriveInformationTimeline, type InformationTimelineConfig, type TimelineTraceFrame } from '@/src/lib/informationProgrammingTimeline';

export function TimelineVisualizer({
  frames,
  code,
  config,
  isFinished,
}: {
  frames: TimelineTraceFrame[];
  code: string;
  config: InformationTimelineConfig;
  isFinished: boolean;
}) {
  const events = deriveInformationTimeline(frames, code, config);
  if (events.length === 0) {
    if (!isFinished) return null;
    return (
      <section aria-label="時間軸を表示できない理由" className="border border-slate-300 bg-slate-50 p-3">
        <h3 className="font-bold text-slate-900">時間軸は表示できません</h3>
        <p className="mt-1 text-sm leading-6 text-slate-700">実行履歴から到着・開始・終了の値を対応づけられません。コードを変更した場合は、同じ客の到着配列・開始時刻・終了時刻の更新を保つと時間軸を表示できます。</p>
      </section>
    );
  }

  const finalTime = Math.max(1, ...events.map((event) => event.finish));
  const tickStep = Math.max(1, Math.ceil(finalTime / 8));
  const ticks = Array.from({ length: Math.floor(finalTime / tickStep) + 1 }, (_, index) => index * tickStep);
  if (ticks.at(-1) !== finalTime) ticks.push(finalTime);

  return (
    <section aria-label="実行結果から作成した時間軸" className="border border-slate-300 bg-slate-50 p-3">
      <h3 className="font-bold text-slate-900">客ごとの時間軸</h3>
      <p className="mt-1 text-sm leading-6 text-slate-700">実際の実行履歴から、到着・待ち時間・窓口の処理時間を表示します。単位は{config.unit}です。</p>
      <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-700">
        <span className="flex items-center gap-1"><span aria-hidden="true" className="inline-block h-3 w-3 border border-slate-500 bg-slate-200" />待ち時間</span>
        <span className="flex items-center gap-1"><span aria-hidden="true" className="inline-block h-3 w-3 border border-blue-800 bg-blue-700" />窓口の処理時間</span>
      </div>
      <div className="mt-2 max-w-full overflow-x-auto pb-2">
        <div className="min-w-[32rem]">
          <div aria-hidden="true" className="grid grid-cols-[3.25rem_minmax(0,1fr)] gap-2">
            <span />
            <div className="relative h-7 border-b border-slate-500">
              {ticks.map((tick) => <span key={tick} className="absolute bottom-0 -translate-x-1/2 px-1 text-xs text-slate-700" style={{ left: `${tick / finalTime * 100}%` }}>{tick}</span>)}
            </div>
          </div>
          {events.map((event) => {
            const entityNumber = event.index - config.indexBase + 1;
            return (
              <div key={event.index} className="grid grid-cols-[3.25rem_minmax(0,1fr)] items-center gap-x-2 border-b border-slate-200 py-2">
                <span className="text-sm font-semibold text-slate-900">{config.entityLabel}{entityNumber}</span>
                <div aria-hidden="true" className="relative h-7 border-x border-slate-300 bg-white">
                  {ticks.map((tick) => <span key={tick} className="absolute inset-y-0 border-l border-dotted border-slate-200" style={{ left: `${tick / finalTime * 100}%` }} />)}
                  <span className="absolute inset-y-1 z-10 bg-slate-200" style={{ left: `${event.arrival / finalTime * 100}%`, width: `${(event.start - event.arrival) / finalTime * 100}%` }} />
                  <span className="absolute inset-y-1 z-10 border border-blue-900 bg-blue-700" style={{ left: `${event.start / finalTime * 100}%`, width: `${(event.finish - event.start) / finalTime * 100}%` }} />
                </div>
                <p className="col-start-2 text-xs leading-5 text-slate-700">到着 {event.arrival}{config.unit}　待ち {event.start - event.arrival}{config.unit}　処理 {event.start}〜{event.finish}{config.unit}</p>
              </div>
            );
          })}
        </div>
      </div>
      <p className="text-xs text-slate-600">棒の位置と長さは、コードを実行した時点までの変数値に対応します。画面幅が狭い場合は時間軸を横にスクロールできます。</p>
    </section>
  );
}
