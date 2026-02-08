"use client";

import { useEffect, useState } from "react";
import L from "leaflet";
import { MapContainer, TileLayer, CircleMarker, Popup, useMap } from "react-leaflet";
import type { StopWithScore } from "@/types";
import { getMirageColor } from "@/types";
import MirageScore from "./MirageScore";
import "leaflet/dist/leaflet.css";

interface MapViewProps {
  stops: StopWithScore[];
}

function HeatmapLayer({ stops, visible }: { stops: StopWithScore[]; visible: boolean }) {
  const map = useMap();

  useEffect(() => {
    if (!visible || stops.length === 0) return;

    let heatLayer: L.Layer | null = null;

    (async () => {
      // leaflet.heat patches the global L object as a side-effect
      await import("leaflet.heat");
      const points = stops
        .filter((s) => s.reportCount > 0)
        .map((s) => [s.lat, s.lng, s.mirageScore / 100] as [number, number, number]);

      heatLayer = (L as any).heatLayer(points, {
        radius: 35,
        blur: 25,
        maxZoom: 15,
        max: 1.0,
        gradient: {
          0.2: "#30D158",
          0.5: "#FF9F0A",
          0.8: "#FF3B30",
          1.0: "#FF2D20",
        },
      });
      heatLayer!.addTo(map);
    })();

    return () => {
      if (heatLayer) map.removeLayer(heatLayer);
    };
  }, [map, stops, visible]);

  return null;
}

export default function MapView({ stops }: MapViewProps) {
  const [showHeatmap, setShowHeatmap] = useState(false);

  return (
    <div className="relative w-full h-full">
      <MapContainer
        center={[19.076, 72.8777]}
        zoom={12}
        className="w-full h-full"
        style={{ background: "#050510" }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        />

        <HeatmapLayer stops={stops} visible={showHeatmap} />

        {stops.map((stop) => {
          const color = getMirageColor(stop.mirageScore);
          const radius = Math.max(6, Math.min(18, 6 + stop.reportCount * 0.8));

          return (
            <CircleMarker
              key={stop.id}
              center={[stop.lat, stop.lng]}
              radius={radius}
              pathOptions={{
                fillColor: color,
                color: color,
                weight: 2,
                opacity: 0.95,
                fillOpacity: 0.7,
              }}
            >
              <Popup>
                <div className="text-gray-900 min-w-[200px]">
                  <h3 className="font-bold text-base mb-1">{stop.name}</h3>
                  <p className="text-xs text-gray-500 mb-2">{stop.area}</p>
                  <div className="flex items-center gap-3 mb-2">
                    <MirageScore score={stop.mirageScore} size="sm" showLabel />
                    <div className="text-xs space-y-0.5">
                      <p>
                        <span className="text-gray-400">Reports:</span>{" "}
                        <span className="font-bold text-gray-700">{stop.reportCount}</span>
                      </p>
                      <p>
                        <span className="text-gray-400">Predicted:</span>{" "}
                        <span className="font-bold text-gray-700">{stop.avgPredicted}m</span>
                      </p>
                      <p>
                        <span className="text-gray-400">Actual:</span>{" "}
                        <span className="font-bold text-[#FF3B30]">{stop.avgActual}m</span>
                      </p>
                    </div>
                  </div>
                  {stop.avgGap > 0 && (
                    <p className="text-[#FF3B30] font-bold text-xs">
                      +{stop.avgGap} min average gap
                    </p>
                  )}
                </div>
              </Popup>
            </CircleMarker>
          );
        })}
      </MapContainer>

      {/* Controls */}
      <div className="absolute top-4 right-4 z-[1000]">
        <button
          onClick={() => setShowHeatmap(!showHeatmap)}
          className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all duration-300 ${
            showHeatmap
              ? "bg-[#FF9F0A] text-[#050510] shadow-[0_0_20px_rgba(255,159,10,0.25)]"
              : "glass text-white/65 hover:text-white/95 hover:bg-white/[0.08]"
          }`}
        >
          {showHeatmap ? "Hide Heatmap" : "Show Heatmap"}
        </button>
      </div>

      {/* Legend */}
      <div className="absolute bottom-6 left-4 z-[1000] glass rounded-2xl p-4">
        <p className="text-[10px] font-bold text-white/50 mb-2.5 uppercase tracking-[0.15em]">
          Reliability Score
        </p>
        <div className="space-y-2">
          <div className="flex items-center gap-2.5">
            <div className="w-3 h-3 rounded-full bg-[#30D158] shadow-[0_0_8px_rgba(48,209,88,0.4)]" />
            <span className="text-[11px] text-white/55 font-medium">0-30% Reliable</span>
          </div>
          <div className="flex items-center gap-2.5">
            <div className="w-3 h-3 rounded-full bg-[#FF9F0A] shadow-[0_0_8px_rgba(255,159,10,0.4)]" />
            <span className="text-[11px] text-white/55 font-medium">31-60% Moderate</span>
          </div>
          <div className="flex items-center gap-2.5">
            <div className="w-3 h-3 rounded-full bg-[#FF3B30] shadow-[0_0_8px_rgba(255,59,48,0.4)]" />
            <span className="text-[11px] text-white/55 font-medium">61-100% Unreliable</span>
          </div>
        </div>
      </div>
    </div>
  );
}
