export default function WeeklyChart({
  data,
  height = 140,
}: {
  data: { day: string; hours: number }[];
  height?: number;
}) {
  const max = Math.max(...data.map((d) => d.hours));
  return (
    <div className="flex h-full items-end justify-between gap-2" style={{ height }}>
      {data.map((d) => {
        const pct = (d.hours / max) * 100;
        return (
          <div key={d.day} className="flex flex-1 flex-col items-center gap-2">
            <span className="text-[10px] font-semibold text-slate-400">{d.hours}h</span>
            <div className="flex w-full flex-1 items-end">
              <div
                className="w-full rounded-t-xl bg-gradient-to-t from-lavender-300 to-lavender-500 transition-all duration-700"
                style={{ height: `${Math.max(6, pct)}%` }}
              />
            </div>
            <span className="text-[11px] font-medium text-slate-400">{d.day}</span>
          </div>
        );
      })}
    </div>
  );
}