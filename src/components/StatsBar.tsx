"use client";

import { useEffect, useState } from "react";

interface StatsBarProps {
  totalReports: number;
  avgGap: number;
  worstStop: string;
  worstScore: number;
}

function AnimatedNumber({ value, suffix = "" }: { value: number; suffix?: string }) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const duration = 1200;
    const steps = 40;
    const increment = value / steps;
    let current = 0;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      current = Math.min(Math.round(increment * step), value);
      setDisplay(current);
      if (step >= steps) clearInterval(timer);
    }, duration / steps);

    return () => clearInterval(timer);
  }, [value]);

  return (
    <span>
      {display}
      {suffix}
    </span>
  );
}

export default function StatsBar({
  totalReports,
  avgGap,
  worstStop,
  worstScore,
}: StatsBarProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-4xl mx-auto w-full px-4 stagger">
      <div className="glass glass-hover rounded-2xl p-6 text-center animate-fade-up">
        <p className="text-3xl font-black text-[#FF9F0A] animate-count-up">
          <AnimatedNumber value={totalReports} />
        </p>
        <p className="text-[11px] text-white/40 mt-2 uppercase tracking-[0.15em] font-semibold">
          Total Reports
        </p>
      </div>
      <div className="glass glass-hover rounded-2xl p-6 text-center animate-fade-up">
        <p className="text-3xl font-black text-[#FF3B30] animate-count-up">
          +<AnimatedNumber value={avgGap} suffix="m" />
        </p>
        <p className="text-[11px] text-white/40 mt-2 uppercase tracking-[0.15em] font-semibold">
          Avg Wait Gap
        </p>
      </div>
      <div className="glass glass-hover rounded-2xl p-6 text-center animate-fade-up">
        <p className="text-sm font-bold text-[#FF3B30] truncate mb-1">
          {worstStop}
        </p>
        <p className="text-2xl font-black text-[#FF3B30] animate-count-up">
          <AnimatedNumber value={worstScore} suffix="%" />
        </p>
        <p className="text-[11px] text-white/40 mt-2 uppercase tracking-[0.15em] font-semibold">
          Most Deceptive
        </p>
      </div>
    </div>
  );
}
