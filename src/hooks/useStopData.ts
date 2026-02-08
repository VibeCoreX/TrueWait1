"use client";

import { useEffect, useState } from "react";
import { getAllBusStops, getAllReports } from "@/lib/firestore";
import { MUMBAI_BUS_STOPS } from "@/lib/busStops";
import { generateSeedReports } from "@/lib/seedData";
import { calculateAllStopStats } from "@/lib/mirageScore";
import type { StopWithScore, Report } from "@/types";

interface StopData {
  stops: StopWithScore[];
  reports: Report[];
  totalReports: number;
  loading: boolean;
}

export function useStopData(): StopData {
  const [stops, setStops] = useState<StopWithScore[]>([]);
  const [reports, setReports] = useState<Report[]>([]);
  const [totalReports, setTotalReports] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        // Try Firestore first
        const [busStops, firestoreReports] = await Promise.all([
          getAllBusStops(),
          getAllReports(),
        ]);

        if (busStops.length > 0 && firestoreReports.length > 0) {
          const scored = calculateAllStopStats(busStops, firestoreReports);
          setStops(scored);
          setReports(firestoreReports);
          setTotalReports(firestoreReports.length);
          setLoading(false);
          return;
        }
      } catch {
        // Firestore unavailable — fall through to local fallback
      }

      // Fallback: use local bus stops + generated seed reports
      const localReports: Report[] = generateSeedReports().map((r, i) => ({
        ...r,
        id: `local-${i}`,
      }));
      const scored = calculateAllStopStats(MUMBAI_BUS_STOPS, localReports);
      setStops(scored);
      setReports(localReports);
      setTotalReports(localReports.length);
      setLoading(false);
    }

    load();
  }, []);

  return { stops, reports, totalReports, loading };
}
