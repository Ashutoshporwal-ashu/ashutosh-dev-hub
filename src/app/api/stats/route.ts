import { NextResponse } from "next/server";
import { getCodingStats } from "@/services/statsService";

export async function GET() {
  const stats = await getCodingStats();
  return NextResponse.json(stats);
}
