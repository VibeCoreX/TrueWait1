import { MUMBAI_BUS_STOPS } from "./busStops";
import type { Report } from "@/types";
import { SOURCES } from "@/types";

/**
 * Generate ~250 realistic demo reports spread across all Mumbai stops.
 * Some stops are intentionally made more unreliable (higher mirage scores).
 */

// Stops that should appear very unreliable (high mirage score)
const HIGH_MIRAGE_STOPS = [
  "mira-road",
  "borivali",
  "andheri",
  "kurla",
  "ghatkopar",
  "thane",
  "mulund",
  "goregaon",
];

// Stops that should appear fairly reliable (low mirage score)
const LOW_MIRAGE_STOPS = [
  "csmt",
  "churchgate",
  "dadar-tt",
  "bandra-station",
  "marine-lines",
];

function randomBetween(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function randomDate(daysBack: number): Date {
  const now = new Date();
  const ms = now.getTime() - randomBetween(0, daysBack * 24 * 60 * 60 * 1000);
  return new Date(ms);
}

function randomSource(): string {
  return SOURCES[randomBetween(0, SOURCES.length - 1)];
}

export function generateSeedReports(): Omit<Report, "id">[] {
  const reports: Omit<Report, "id">[] = [];

  for (const stop of MUMBAI_BUS_STOPS) {
    const isHighMirage = HIGH_MIRAGE_STOPS.includes(stop.id);
    const isLowMirage = LOW_MIRAGE_STOPS.includes(stop.id);

    // More reports for well-known stops
    const reportCount = isHighMirage
      ? randomBetween(10, 15)
      : isLowMirage
      ? randomBetween(8, 12)
      : randomBetween(5, 9);

    for (let i = 0; i < reportCount; i++) {
      const predicted = randomBetween(2, 12);
      let actual: number;

      if (isHighMirage) {
        // 70-80% chance of big deception
        if (Math.random() < 0.75) {
          actual = predicted + randomBetween(8, 25); // big gap
        } else {
          actual = predicted + randomBetween(0, 3); // occasionally okay
        }
      } else if (isLowMirage) {
        // 15-20% chance of deception
        if (Math.random() < 0.18) {
          actual = predicted + randomBetween(6, 15);
        } else {
          actual = predicted + randomBetween(0, 3); // mostly accurate
        }
      } else {
        // Moderate — 40-50% chance
        if (Math.random() < 0.45) {
          actual = predicted + randomBetween(5, 18);
        } else {
          actual = predicted + randomBetween(0, 4);
        }
      }

      reports.push({
        busStopId: stop.id,
        predictedMinutes: predicted,
        actualMinutes: actual,
        source: randomSource(),
        createdAt: randomDate(7),
      });
    }
  }

  return reports;
}
