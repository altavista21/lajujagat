export const PRICE_PER_KM = 5000;

export function calculateRoutePrice(distanceKm: number): number {
  if (!Number.isInteger(distanceKm) || distanceKm < 1) {
    throw new Error("Jarak rute harus berupa bilangan bulat positif.");
  }
  return distanceKm * PRICE_PER_KM;
}
