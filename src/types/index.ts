export interface BusStop {
  id: string;
  name: string;
  area: string;
  lat: number;
  lng: number;
  routes: string[];
}

export interface Report {
  id: string;
  busStopId: string;
  predictedMinutes: number;
  actualMinutes: number;
  source: string;
  createdAt: Date;
}

export interface StopWithScore extends BusStop {
  mirageScore: number;
  reportCount: number;
  avgPredicted: number;
  avgActual: number;
  avgGap: number;
}

export type MirageLevel = "reliable" | "moderate" | "unreliable";

export function getMirageLevel(score: number): MirageLevel {
  if (score <= 30) return "reliable";
  if (score <= 60) return "moderate";
  return "unreliable";
}

export function getMirageColor(score: number): string {
  if (score <= 30) return "#30D158"; // vivid green
  if (score <= 60) return "#FF9F0A"; // vivid amber
  return "#FF3B30"; // vivid red
}

export const SOURCES = ["Google Maps", "Chalo", "BEST App", "Other"] as const;
export type Source = (typeof SOURCES)[number];
