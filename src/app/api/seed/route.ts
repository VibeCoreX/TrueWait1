import { NextResponse } from "next/server";
import { MUMBAI_BUS_STOPS } from "@/lib/busStops";
import { generateSeedReports } from "@/lib/seedData";
import { seedBusStop, seedReport } from "@/lib/firestore";

export async function POST() {
  try {
    // Seed bus stops
    const stopPromises = MUMBAI_BUS_STOPS.map((stop) => seedBusStop(stop));
    await Promise.all(stopPromises);

    // Seed reports
    const reports = generateSeedReports();
    const reportPromises = reports.map((report) => seedReport(report));
    await Promise.all(reportPromises);

    return NextResponse.json({
      success: true,
      message: `Seeded ${MUMBAI_BUS_STOPS.length} bus stops and ${reports.length} reports.`,
    });
  } catch (error) {
    console.error("Seed error:", error);
    return NextResponse.json(
      { success: false, error: String(error) },
      { status: 500 }
    );
  }
}
