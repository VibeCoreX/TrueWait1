"use client";

import { useState } from "react";
import { MUMBAI_BUS_STOPS } from "@/lib/busStops";
import { addReport } from "@/lib/firestore";
import { SOURCES } from "@/types";

const QUICK_PREDICTED = [2, 4, 6, 8, 10, 15];
const QUICK_ACTUAL = [5, 10, 15, 20, 25, 30];

export default function ReportForm() {
  const [busStopId, setBusStopId] = useState("");
  const [predicted, setPredicted] = useState<number | "">("");
  const [actual, setActual] = useState<number | "">("");
  const [source, setSource] = useState<string>(SOURCES[0]);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredStops = MUMBAI_BUS_STOPS.filter(
    (s) =>
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.area.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const selectedStop = MUMBAI_BUS_STOPS.find((s) => s.id === busStopId);

  const gap =
    typeof predicted === "number" && typeof actual === "number"
      ? actual - predicted
      : null;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!busStopId || !predicted || !actual) return;

    setSubmitting(true);
    try {
      await addReport({
        busStopId,
        predictedMinutes: predicted as number,
        actualMinutes: actual as number,
        source,
      });
      setSubmitted(true);
    } catch (err) {
      console.error("Failed to submit report:", err);
      alert("Failed to submit. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  function resetForm() {
    setBusStopId("");
    setPredicted("");
    setActual("");
    setSource(SOURCES[0]);
    setSearchQuery("");
    setSubmitted(false);
  }

  if (submitted) {
    return (
      <div className="max-w-md mx-auto text-center py-16 px-6 animate-fade-up">
        <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-[#30D158]/10 border border-[#30D158]/25 flex items-center justify-center">
          <svg className="w-7 h-7 text-[#30D158]" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 6L9 17l-5-5" />
          </svg>
        </div>
        <h2 className="text-2xl font-bold text-white/95 mb-2">Report Submitted</h2>
        {gap !== null && gap > 0 ? (
          <div className="my-8">
            <p className="text-white/40 text-sm mb-2">You lost</p>
            <p className="text-5xl font-black text-[#FF3B30]">{gap} min</p>
            <p className="text-white/40 text-sm mt-2">to inaccurate prediction</p>
          </div>
        ) : (
          <div className="my-8">
            <p className="text-[#30D158] text-lg font-bold">
              This prediction was accurate
            </p>
          </div>
        )}
        <p className="text-white/40 text-sm mb-8">
          At <span className="text-white/80 font-semibold">{selectedStop?.name}</span>
        </p>
        <button
          onClick={resetForm}
          className="px-7 py-3.5 bg-[#FF9F0A] hover:bg-[#FFB340] text-[#050510] font-bold rounded-xl btn-glow transition-all duration-300"
        >
          Report Another
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-md mx-auto space-y-6 px-4 animate-fade-up">
      <div className="glass rounded-2xl p-6 space-y-6">
        {/* Step 1: Select Bus Stop */}
        <div>
          <label className="block text-xs font-semibold text-white/50 mb-2 uppercase tracking-[0.12em]">
            1 / Select Bus Stop
          </label>
          <input
            type="text"
            placeholder="Search stops..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-4 py-3 input-premium rounded-xl text-white placeholder-white/25 focus:outline-none text-sm"
          />
          {(searchQuery || !busStopId) && (
            <div className="mt-2 max-h-48 overflow-y-auto glass rounded-xl">
              {filteredStops.map((stop) => (
                <button
                  key={stop.id}
                  type="button"
                  onClick={() => {
                    setBusStopId(stop.id);
                    setSearchQuery("");
                  }}
                  className={`w-full text-left px-4 py-3 text-sm transition-all duration-200 border-b border-white/[0.04] last:border-0 ${
                    busStopId === stop.id
                      ? "bg-[#FF9F0A]/10 text-[#FF9F0A]"
                      : "text-white/55 hover:bg-white/[0.05] hover:text-white/90"
                  }`}
                >
                  <span className="font-medium">{stop.name}</span>
                  <span className="text-white/25 ml-2 text-xs">{stop.area}</span>
                </button>
              ))}
            </div>
          )}
          {selectedStop && !searchQuery && (
            <div className="mt-2 px-4 py-3 bg-[#FF9F0A]/8 border border-[#FF9F0A]/20 rounded-xl text-[#FF9F0A]/90 text-sm flex items-center justify-between">
              <span className="font-medium">{selectedStop.name}</span>
              <button
                type="button"
                onClick={() => setBusStopId("")}
                className="text-[#FF9F0A]/60 hover:text-[#FF9F0A] text-xs font-semibold transition-colors"
              >
                Change
              </button>
            </div>
          )}
        </div>

        {/* Step 2: Predicted time */}
        <div>
          <label className="block text-xs font-semibold text-white/50 mb-2 uppercase tracking-[0.12em]">
            2 / App predicted (minutes)
          </label>
          <div className="flex flex-wrap gap-2 mb-3">
            {QUICK_PREDICTED.map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => setPredicted(n)}
                className={`px-4 py-2.5 rounded-lg text-sm font-bold transition-all duration-200 ${
                  predicted === n
                    ? "bg-[#FF9F0A] text-[#050510] shadow-[0_0_16px_rgba(255,159,10,0.25)]"
                    : "bg-white/[0.05] text-white/45 hover:text-white/80 hover:bg-white/[0.08] border border-white/[0.08]"
                }`}
              >
                {n}m
              </button>
            ))}
          </div>
          <input
            type="number"
            min={1}
            max={60}
            placeholder="Or type exact minutes..."
            value={predicted}
            onChange={(e) =>
              setPredicted(e.target.value ? parseInt(e.target.value) : "")
            }
            className="w-full px-4 py-3 input-premium rounded-xl text-white placeholder-white/25 focus:outline-none text-sm"
          />
        </div>

        {/* Step 3: Actual wait */}
        <div>
          <label className="block text-xs font-semibold text-white/50 mb-2 uppercase tracking-[0.12em]">
            3 / Actually waited (minutes)
          </label>
          <div className="flex flex-wrap gap-2 mb-3">
            {QUICK_ACTUAL.map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => setActual(n)}
                className={`px-4 py-2.5 rounded-lg text-sm font-bold transition-all duration-200 ${
                  actual === n
                    ? "bg-[#FF3B30] text-white shadow-[0_0_16px_rgba(255,59,48,0.25)]"
                    : "bg-white/[0.05] text-white/45 hover:text-white/80 hover:bg-white/[0.08] border border-white/[0.08]"
                }`}
              >
                {n}m
              </button>
            ))}
          </div>
          <input
            type="number"
            min={0}
            max={120}
            placeholder="Or type exact minutes..."
            value={actual}
            onChange={(e) =>
              setActual(e.target.value ? parseInt(e.target.value) : "")
            }
            className="w-full px-4 py-3 input-premium rounded-xl text-white placeholder-white/25 focus:outline-none text-sm"
          />
        </div>

        {/* Live gap display */}
        {gap !== null && (
          <div
            className={`text-center py-3.5 rounded-xl font-bold text-sm ${
              gap > 0
                ? "bg-[#FF3B30]/8 text-[#FF3B30] border border-[#FF3B30]/15"
                : "bg-[#30D158]/8 text-[#30D158] border border-[#30D158]/15"
            }`}
          >
            {gap > 0 ? `+${gap} min gap detected` : "Prediction was accurate"}
          </div>
        )}

        {/* Step 4: Source */}
        <div>
          <label className="block text-xs font-semibold text-white/50 mb-2 uppercase tracking-[0.12em]">
            4 / Which app predicted this?
          </label>
          <select
            value={source}
            onChange={(e) => setSource(e.target.value)}
            className="w-full px-4 py-3 input-premium rounded-xl text-white focus:outline-none text-sm"
          >
            {SOURCES.map((s) => (
              <option key={s} value={s} className="bg-[#0a0a1a]">
                {s}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={!busStopId || !predicted || !actual || submitting}
        className="w-full py-4 bg-[#FF9F0A] hover:bg-[#FFB340] disabled:bg-white/[0.05] disabled:text-white/25 disabled:border disabled:border-white/[0.08] text-[#050510] font-bold text-sm rounded-xl btn-glow transition-all duration-300"
      >
        {submitting ? "Submitting..." : "Submit Report"}
      </button>
    </form>
  );
}
