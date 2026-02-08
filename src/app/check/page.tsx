"use client";

import { useState } from "react";
import { useStopData } from "@/hooks/useStopData";
import StopCard from "@/components/StopCard";

export default function CheckPage() {
  const { stops, reports, loading } = useStopData();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedStopId, setSelectedStopId] = useState("");

  const filteredStops = stops.filter(
    (s) =>
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.area.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const selectedStop = stops.find((s) => s.id === selectedStopId);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center animate-fade-in">
          <div className="w-10 h-10 mx-auto mb-4 rounded-full border-2 border-white/10 border-t-[#FF9F0A] animate-spin" />
          <p className="text-white/40 text-sm">Loading stop data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-10 bg-grid">
      <div className="max-w-lg mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-10 animate-fade-up">
          <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#FF9F0A]/60 mb-4">
            Lookup
          </p>
          <h1 className="text-3xl font-black text-white/95 tracking-tight mb-3">
            Check a Stop
          </h1>
          <p className="text-white/45 text-sm max-w-sm mx-auto leading-relaxed">
            Search for any bus stop to see how accurate its predictions really are.
          </p>
        </div>

        {/* Search */}
        <div className="mb-8 animate-fade-up" style={{ animationDelay: "100ms" }}>
          <input
            type="text"
            placeholder="Search by stop name or area..."
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              if (e.target.value) setSelectedStopId("");
            }}
            className="w-full px-4 py-3.5 input-premium rounded-xl text-white placeholder-white/30 focus:outline-none text-sm"
          />

          {/* Stop list */}
          {(searchQuery || !selectedStopId) && (
            <div className="mt-3 max-h-64 overflow-y-auto glass rounded-xl">
              {filteredStops.map((stop) => {
                const color =
                  stop.reportCount > 0
                    ? stop.mirageScore <= 30
                      ? "bg-[#30D158]"
                      : stop.mirageScore <= 60
                      ? "bg-[#FF9F0A]"
                      : "bg-[#FF3B30]"
                    : "bg-white/25";

                return (
                  <button
                    key={stop.id}
                    type="button"
                    onClick={() => {
                      setSelectedStopId(stop.id);
                      setSearchQuery("");
                    }}
                    className={`w-full text-left px-4 py-3.5 text-sm transition-all duration-200 border-b border-white/[0.04] last:border-0 flex items-center gap-3 ${
                      selectedStopId === stop.id
                        ? "bg-[#FF9F0A]/10 text-[#FF9F0A]"
                        : "text-white/55 hover:bg-white/[0.05] hover:text-white/90"
                    }`}
                  >
                    <div className={`w-2.5 h-2.5 rounded-full ${color} shrink-0 shadow-[0_0_6px_rgba(255,255,255,0.1)]`} />
                    <div className="flex-1 min-w-0">
                      <span className="font-semibold">{stop.name}</span>
                      <span className="text-white/25 ml-2 text-xs">
                        {stop.area}
                      </span>
                    </div>
                    {stop.reportCount > 0 && (
                      <span className="text-[11px] text-white/35 tabular-nums font-semibold">
                        {stop.mirageScore}%
                      </span>
                    )}
                  </button>
                );
              })}
              {filteredStops.length === 0 && (
                <p className="text-white/30 text-sm text-center py-5">
                  No stops match your search
                </p>
              )}
            </div>
          )}
        </div>

        {/* Selected stop card */}
        {selectedStop && (
          <div className="flex flex-col items-center">
            <StopCard stop={selectedStop} reports={reports} />
            <button
              onClick={() => setSelectedStopId("")}
              className="mt-5 text-xs text-white/35 hover:text-white/70 transition-colors font-medium"
            >
              Select a different stop
            </button>
          </div>
        )}

        {/* No selection prompt */}
        {!selectedStop && !searchQuery && (
          <div className="text-center py-16 animate-fade-in">
            <div className="w-14 h-14 mx-auto mb-5 rounded-full glass flex items-center justify-center">
              <svg
                className="w-6 h-6 text-white/30"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
            </div>
            <p className="text-white/30 text-sm">
              Search above to check any bus stop
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
