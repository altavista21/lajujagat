import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import cities from "@/data/indonesia-cities.json";

export const runtime = "nodejs";

export async function GET() {
  try {
    const routes = await prisma.route.findMany({
      where: { active: true },
      select: { origin: true, destination: true, distanceKm: true },
      orderBy: [{ origin: "asc" }, { destination: "asc" }]
    });
    return NextResponse.json({ routes, cities });
  } catch (error) {
    console.error("[GET /api/routes] Database request failed:", error);
    return NextResponse.json(
      { routes: [], cities, message: "Data rute belum dapat dimuat. Koneksi database sedang bermasalah." },
      { status: 503 }
    );
  }
}
