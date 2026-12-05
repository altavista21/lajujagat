import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import cities from "@/data/indonesia-cities.json";

export const runtime = "nodejs";

export async function GET() {
  const routes = await prisma.route.findMany({
    where: { active: true },
    select: { origin: true, destination: true, distanceKm: true },
    orderBy: [{ origin: "asc" }, { destination: "asc" }]
  });
  return NextResponse.json({ routes, cities });
}
