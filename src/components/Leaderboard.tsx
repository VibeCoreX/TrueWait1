import type { StopWithScore } from "@/types";
import { getMirageColor } from "@/types";

interface LeaderboardProps {
  title: string;
  stops: StopWithScore[];
  type: "worst" | "best";
}

export default function Leaderboard({ title, stops, type }: LeaderboardProps) {
  return (
    <div className="glass rounded-2xl p-6">
      <h3 className="text-sm font-bold text-white/85 mb-5 tracking-tight">
        {title}
      </h3>
      <div className="space-y-2.5 stagger">
        {stops.map((stop, i) => {
          const color = getMirageColor(stop.mirageScore);
          return (
            <div
              key={stop.id}
              className="flex items-center gap-3 px-4 py-3 bg-white/[0.03] hover:bg-white/[0.06] rounded-xl transition-all duration-200 animate-fade-up border border-white/[0.04]"
            >
              <span
                className="text-sm font-black w-6 text-center"
                style={{ color }}
              >
                {i + 1}
              </span>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-white/85 truncate">
                  {stop.name}
                </p>
                <p className="text-[11px] text-white/35">{stop.area}</p>
              </div>
              <div className="text-right flex items-center gap-2.5">
                <div>
                  <p className="text-sm font-bold tabular-nums" style={{ color }}>
                    {stop.mirageScore}%
                  </p>
                  <p className="text-[10px] text-white/30 font-medium">
                    {stop.reportCount} reports
                  </p>
                </div>
                {type === "worst" && stop.avgGap > 0 && (
                  <span className="text-[10px] text-[#FF3B30] font-bold whitespace-nowrap bg-[#FF3B30]/8 px-2 py-1 rounded-lg border border-[#FF3B30]/12">
                    +{stop.avgGap}m
                  </span>
                )}
              </div>
            </div>
          );
        })}
        {stops.length === 0 && (
          <p className="text-white/30 text-sm text-center py-5">
            No data yet
          </p>
        )}
      </div>
    </div>
  );
}
