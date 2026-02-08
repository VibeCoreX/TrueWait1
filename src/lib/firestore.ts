import {
  collection,
  addDoc,
  getDocs,
  doc,
  setDoc,
  query,
  orderBy,
  Timestamp,
} from "firebase/firestore";
import { db } from "./firebase";
import type { BusStop, Report } from "@/types";

// ── Bus Stops ──────────────────────────────────────────────

export async function seedBusStop(stop: BusStop): Promise<void> {
  await setDoc(doc(db, "busStops", stop.id), stop);
}

export async function getAllBusStops(): Promise<BusStop[]> {
  const snap = await getDocs(collection(db, "busStops"));
  return snap.docs.map((d) => ({ id: d.id, ...d.data() } as BusStop));
}

// ── Reports ────────────────────────────────────────────────

export async function addReport(
  report: Omit<Report, "id" | "createdAt">
): Promise<string> {
  const docRef = await addDoc(collection(db, "reports"), {
    ...report,
    createdAt: Timestamp.now(),
  });
  return docRef.id;
}

export async function seedReport(
  report: Omit<Report, "id"> & { createdAt: Date }
): Promise<string> {
  const docRef = await addDoc(collection(db, "reports"), {
    busStopId: report.busStopId,
    predictedMinutes: report.predictedMinutes,
    actualMinutes: report.actualMinutes,
    source: report.source,
    createdAt: Timestamp.fromDate(report.createdAt),
  });
  return docRef.id;
}

export async function getAllReports(): Promise<Report[]> {
  const q = query(collection(db, "reports"), orderBy("createdAt", "desc"));
  const snap = await getDocs(q);
  return snap.docs.map((d) => {
    const data = d.data();
    return {
      id: d.id,
      busStopId: data.busStopId,
      predictedMinutes: data.predictedMinutes,
      actualMinutes: data.actualMinutes,
      source: data.source,
      createdAt: data.createdAt?.toDate?.() ?? new Date(),
    } as Report;
  });
}
