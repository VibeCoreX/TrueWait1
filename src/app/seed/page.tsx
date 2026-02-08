"use client";

import { useState } from "react";

export default function SeedPage() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  async function handleSeed() {
    setStatus("loading");
    try {
      const res = await fetch("/api/seed", { method: "POST" });
      const data = await res.json();
      if (data.success) {
        setStatus("success");
        setMessage(data.message);
      } else {
        setStatus("error");
        setMessage(data.error || "Unknown error");
      }
    } catch (err) {
      setStatus("error");
      setMessage(String(err));
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="glass rounded-2xl p-10 max-w-md w-full text-center animate-fade-up">
        <h1 className="text-xl font-bold text-white/95 mb-3">Seed Database</h1>
        <p className="text-white/45 text-sm mb-8 leading-relaxed">
          Populate Firestore with 30 Mumbai bus stops and approximately 250 realistic demo reports for TrueWait.
        </p>

        {status === "idle" && (
          <button
            onClick={handleSeed}
            className="px-7 py-3.5 bg-[#FF9F0A] hover:bg-[#FFB340] text-[#050510] font-bold text-sm rounded-xl btn-glow transition-all duration-300"
          >
            Seed Now
          </button>
        )}

        {status === "loading" && (
          <div className="flex items-center justify-center gap-3 text-[#FF9F0A]/80">
            <div className="w-4 h-4 rounded-full border-2 border-[#FF9F0A]/30 border-t-[#FF9F0A] animate-spin" />
            <span className="text-sm font-medium">Seeding...</span>
          </div>
        )}

        {status === "success" && (
          <div>
            <div className="text-[#30D158] text-base font-bold mb-2">
              Complete
            </div>
            <p className="text-white/40 text-sm">{message}</p>
          </div>
        )}

        {status === "error" && (
          <div>
            <div className="text-[#FF3B30] text-base font-bold mb-2">
              Error
            </div>
            <p className="text-white/40 text-sm mb-4">{message}</p>
            <button
              onClick={handleSeed}
              className="px-7 py-3.5 bg-[#FF9F0A] hover:bg-[#FFB340] text-[#050510] font-bold text-sm rounded-xl btn-glow transition-all duration-300"
            >
              Try Again
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
