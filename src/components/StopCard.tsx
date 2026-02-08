import type { StopWithScore, Report } from "@/types";
import { getMirageColor, getMirageLevel } from "@/types";

interface StopCardProps {
  stop: StopWithScore;
  reports: Report[];
}

const LEVEL_LABELS: Record<string, string> = {
  reliable: "Reliable",
  moderate: "Moderate",
  unreliable: "Unreliable",
};

export default function StopCard({ stop, reports }: StopCardProps) {
  const color = getMirageColor(stop.mirageScore);
  const level = getMirageLevel(stop.mirageScore);
  const stopReports = reports.filter((r) => r.busStopId === stop.id);

  // Source breakdown
  const sourceCounts: Record<string, number> = {};
  for (const r of stopReports) {
    sourceCounts[r.source] = (sourceCounts[r.source] || 0) + 1;
  }
  const sources = Object.entries(sourceCounts).sort((a, b) => b[1] - a[1]);

  // Bar width calculations
  const maxTime = Math.max(stop.avgPredicted, stop.avgActual, 1);

  return (
    <div className="glass rounded-2xl p-7 animate-fade-up max-w-lg w-full">
      {/* Header */}
      <div className="flex items-start justify-between mb-7">
        <div>
          <h2 className="text-xl font-bold text-white/95 tracking-tight">
            {stop.name}
          </h2>
          <p className="text-xs text-white/40 mt-1">{stop.area}</p>
        </div>
        <div className="flex flex-col items-center">
          <div
            className="w-16 h-16 rounded-full flex items-center justify-center font-black text-lg border-2"
            style={{
              borderColor: color,
              color,
              boxShadow: `0 0 20px ${color}25`,
            }}
          >
            {stop.mirageScore}%
          </div>
          <span
            className="text-[10px] font-bold mt-2 uppercase tracking-[0.12em]"
            style={{ color }}
          >
            {LEVEL_LABELS[level]}
          </span>
        </div>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-3 gap-3 mb-7">
        <div className="bg-white/[0.04] rounded-xl p-3.5 text-center border border-white/[0.06]">
          <p className="text-lg font-black text-white/85 tabular-nums">
            {stop.reportCount}
          </p>
          <p className="text-[10px] text-white/35 uppercase tracking-[0.1em] mt-1 font-semibold">
            Reports
          </p>
        </div>
        <div className="bg-white/[0.04] rounded-xl p-3.5 text-center border border-white/[0.06]">
          <p className="text-lg font-black text-[#FF9F0A] tabular-nums">
            {stop.avgPredicted}m
          </p>
          <p className="text-[10px] text-white/35 uppercase tracking-[0.1em] mt-1 font-semibold">
            Avg Predicted
          </p>
        </div>
        <div className="bg-white/[0.04] rounded-xl p-3.5 text-center border border-white/[0.06]">
          <p className="text-lg font-black text-[#FF3B30] tabular-nums">
            {stop.avgActual}m
          </p>
          <p className="text-[10px] text-white/35 uppercase tracking-[0.1em] mt-1 font-semibold">
            Avg Actual
          </p>
        </div>
      </div>

      {/* Visual comparison bars */}
      <div className="mb-7">
        <p className="text-[10px] font-bold text-white/40 uppercase tracking-[0.12em] mb-3">
          Predicted vs Actual
        </p>
        <div className="space-y-3">
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[11px] text-white/50 font-medium">Predicted</span>
              <span className="text-[11px] text-[#FF9F0A] font-bold tabular-nums">
                {stop.avgPredicted}m
              </span>
            </div>
            <div className="w-full h-2.5 bg-white/[0.05] rounded-full overflow-hidden">
              <div
                className="h-full bg-[#FF9F0A]/70 rounded-full transition-all duration-700"
                style={{ width: `${(stop.avgPredicted / maxTime) * 100}%` }}
              />
            </div>
          </div>
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[11px] text-white/50 font-medium">Actual</span>
              <span className="text-[11px] text-[#FF3B30] font-bold tabular-nums">
                {stop.avgActual}m
              </span>
            </div>
            <div className="w-full h-2.5 bg-white/[0.05] rounded-full overflow-hidden">
              <div
                className="h-full bg-[#FF3B30]/70 rounded-full transition-all duration-700"
                style={{ width: `${(stop.avgActual / maxTime) * 100}%` }}
              />
            </div>
          </div>
        </div>
        {stop.avgGap > 0 && (
          <p className="text-xs text-[#FF3B30] font-bold mt-3.5">
            +{stop.avgGap} min average gap
          </p>
        )}
      </div>

      {/* Source breakdown */}
      {sources.length > 0 && (
        <div>
          <p className="text-[10px] font-bold text-white/40 uppercase tracking-[0.12em] mb-3">
            Reports by Source
          </p>
          <div className="space-y-2.5">
            {sources.map(([source, count]) => {
              const pct = Math.round((count / stopReports.length) * 100);
              return (
                <div key={source} className="flex items-center gap-3">
                  <span className="text-[11px] text-white/55 w-24 truncate font-medium">
                    {source}
                  </span>
                  <div className="flex-1 h-2 bg-white/[0.05] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-white/25 rounded-full transition-all duration-500"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <span className="text-[11px] text-white/40 tabular-nums w-14 text-right font-semibold">
                    {count} ({pct}%)
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Routes */}
      {stop.routes && stop.routes.length > 0 && (
        <div className="mt-6 pt-5 border-t border-white/[0.06]">
          <p className="text-[10px] font-bold text-white/40 uppercase tracking-[0.12em] mb-2.5">
            Routes
          </p>
          <div className="flex flex-wrap gap-2">
            {stop.routes.map((route) => (
              <span
                key={route}
                className="px-2.5 py-1 bg-white/[0.05] border border-white/[0.08] rounded-lg text-[11px] text-white/50 font-medium"
              >
                {route}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
