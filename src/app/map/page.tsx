"use client";

import dynamic from "next/dynamic";
import { useStopData } from "@/hooks/useStopData";

const MapView = dynamic(() => import("@/components/MapView"), { ssr: false });

export default function MapPage() {
  const { stops, loading } = useStopData();

  return (
    <div className="h-[calc(100vh-56px)] w-full relative">
      {loading ? (
        <div className="flex items-center justify-center h-full">
          <div className="text-center animate-fade-in">
            <div className="w-10 h-10 mx-auto mb-4 rounded-full border-2 border-white/10 border-t-amber-500 animate-spin" />
            <p className="text-white/30 text-sm">Loading map data...</p>
          </div>
        </div>
      ) : (
        <MapView stops={stops} />
      )}
    </div>
  );
}
