import type { Report, StopWithScore, BusStop } from "@/types";

/**
 * Mirage Score = percentage of reports where actual wait > 1.5x predicted wait.
 * 0-30  = reliable (green)
 * 31-60 = moderate (yellow/amber)
 * 61-100 = unreliable (red)
 */
export function calculateMirageScore(reports: Report[]): number {
  if (reports.length === 0) return 0;
  const deceived = reports.filter(
    (r) => r.actualMinutes > r.predictedMinutes * 1.5
  ).length;
  return Math.round((deceived / reports.length) * 100);
}

export function calculateStopStats(
  stop: BusStop,
  reports: Report[]
): StopWithScore {
  const stopReports = reports.filter((r) => r.busStopId === stop.id);
  const mirageScore = calculateMirageScore(stopReports);

  const avgPredicted =
    stopReports.length > 0
      ? stopReports.reduce((sum, r) => sum + r.predictedMinutes, 0) /
        stopReports.length
      : 0;

  const avgActual =
    stopReports.length > 0
      ? stopReports.reduce((sum, r) => sum + r.actualMinutes, 0) /
        stopReports.length
      : 0;

  return {
    ...stop,
    mirageScore,
    reportCount: stopReports.length,
    avgPredicted: Math.round(avgPredicted * 10) / 10,
    avgActual: Math.round(avgActual * 10) / 10,
    avgGap: Math.round((avgActual - avgPredicted) * 10) / 10,
  };
}

export function calculateAllStopStats(
  stops: BusStop[],
  reports: Report[]
): StopWithScore[] {
  return stops.map((stop) => calculateStopStats(stop, reports));
}
