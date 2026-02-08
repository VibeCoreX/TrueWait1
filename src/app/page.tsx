"use client";

import Hero from "@/components/Hero";
import StatsBar from "@/components/StatsBar";
import { useStopData } from "@/hooks/useStopData";

export default function Home() {
  const { stops, totalReports, loading } = useStopData();

  const withReports = stops.filter((s) => s.reportCount > 0);
  const avgGap =
    withReports.length > 0
      ? Math.round(
          withReports.reduce((sum, s) => sum + s.avgGap, 0) / withReports.length
        )
      : 0;
  const worst = [...withReports].sort(
    (a, b) => b.mirageScore - a.mirageScore
  )[0];

  return (
    <div className="min-h-screen bg-grid">
      <Hero />

      {/* Stats */}
      <section className="py-10">
        {loading ? (
          <div className="text-center text-white/30 text-sm">
            Loading live stats...
          </div>
        ) : (
          <StatsBar
            totalReports={totalReports}
            avgGap={avgGap}
            worstStop={worst?.name ?? "N/A"}
            worstScore={worst?.mirageScore ?? 0}
          />
        )}
      </section>

      {/* How it works */}
      <section className="py-24 px-4">
        <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#FF9F0A]/60 text-center mb-4">
          Three simple steps
        </p>
        <h2 className="text-2xl md:text-3xl font-bold text-white/95 text-center mb-14 tracking-tight">
          How It Works
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-4xl mx-auto stagger">
          {[
            {
              step: "01",
              title: "At a Bus Stop",
              desc: "Open TrueWait and select your bus stop from the list of Mumbai stops.",
            },
            {
              step: "02",
              title: "Report the Gap",
              desc: "Tell us what the app predicted vs. how long you actually waited.",
            },
            {
              step: "03",
              title: "See the Truth",
              desc: "View the city-wide deception map. Red stops mean apps lie badly. Green means reliable.",
            },
          ].map((item) => (
            <div
              key={item.step}
              className="glass glass-hover rounded-2xl p-7 animate-fade-up group cursor-default"
            >
              <span className="text-[11px] font-bold text-[#FF9F0A]/70 tracking-[0.15em] group-hover:text-[#FF9F0A] transition-colors">
                STEP {item.step}
              </span>
              <h3 className="text-base font-bold text-white/90 mt-3 mb-2 tracking-tight">
                {item.title}
              </h3>
              <p className="text-white/45 text-sm leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 text-center border-t border-white/[0.06]">
        <p className="text-white/25 text-xs tracking-wide">
          TrueWait &mdash; You feel it, but you can&apos;t prove it. Until now.
        </p>
      </footer>
    </div>
  );
}
