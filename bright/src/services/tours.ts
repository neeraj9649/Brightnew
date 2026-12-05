import { useEffect, useState } from "react";

export type PackageType = "individual" | "holiday";

export interface TourCard {
  id: string;
  title: string;
  card_image: string;
  location: string;
  city?: string;
  duration: string;
  activity_type: string;
  summary: string;
  package_type: PackageType;
  is_featured?: boolean;
}

export interface TourFeature {
  title: string;
  text: string;
  image: string;
}

export interface TourDetail extends Omit<TourCard, "summary"> {
  headline: string;
  overview: string;
  slider_images: string[];
  highlights: string[];
  faqs: { question: string; answer: string }[];
  presentation: {
    summary: string;
    hero_image: string;
    audience: string;
    hotels: TourFeature[];
    activities: TourFeature[];
    travel_info: { label: string; value: string }[];
  };
}

interface TourPage {
  items: TourCard[];
  total: number;
}

const baseUrl = (import.meta.env.VITE_TOURS_API_URL || "https://bp.nsiif.in").replace(/\/+$/, "");

async function get<T>(path: string, signal: AbortSignal): Promise<T | null> {
  const response = await fetch(`${baseUrl}${path}`, { signal });
  if (response.status === 404) return null;
  if (!response.ok) throw new Error("Couldn’t load the tour catalogue.");
  const body: { data: T } = await response.json();
  return body.data;
}

async function listTours(query: string, signal: AbortSignal) {
  const items = new Map<string, TourCard>();
  const params = new URLSearchParams(query);
  const maxItems = Number(params.get("limit")) || Infinity;
  const limit = Math.min(maxItems, 100);
  for (let offset = 0; ; offset += limit) {
    params.set("limit", String(limit));
    params.set("offset", String(offset));
    const page = await get<TourPage>(`/public/tours?${params}`, signal);
    if (!page) throw new Error("Couldn’t load the tour catalogue.");
    for (const item of page.items) items.set(item.id, item);
    if (page.items.length < limit || offset + limit >= Math.min(maxItems, page.total)) return Array.from(items.values());
  }
}

type TourRequest<T> =
  | { status: "loading" }
  | { status: "error" }
  | { status: "ready"; data: T };

function useTourRequest<T>(key: string, load: (key: string, signal: AbortSignal) => Promise<T>) {
  const [attempt, setAttempt] = useState(0);
  const [request, setRequest] = useState<{ key: string; attempt: number; result: TourRequest<T> }>();
  useEffect(() => {
    const controller = new AbortController();
    load(key, controller.signal).then(
      (data) => {
        if (!controller.signal.aborted) setRequest({ key, attempt, result: { status: "ready", data } });
      },
      () => {
        if (!controller.signal.aborted) setRequest({ key, attempt, result: { status: "error" } });
      },
    );
    return () => controller.abort();
  }, [key, attempt, load]);
  const result: TourRequest<T> = request?.key === key && request.attempt === attempt ? request.result : { status: "loading" };
  return { result, retry: () => setAttempt((value) => value + 1) };
}

export function useTours(type: PackageType, { location, featured, maxItems }: { location?: string; featured?: boolean; maxItems?: number } = {}) {
  const query = new URLSearchParams({ package_type: type });
  if (location) query.set("location", location);
  if (featured) query.set("featured", "true");
  if (maxItems) query.set("limit", String(maxItems));
  return useTourRequest(query.toString(), listTours);
}

const uuid = /^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i;
const getTour = (id: string, signal: AbortSignal) =>
  uuid.test(id) ? get<TourDetail>(`/public/tours/id/${id}`, signal) : Promise.resolve(null);

export const useTour = (id: string) => useTourRequest(id, getTour);
export const tourDetailPath = (id: string) => `/packages/${id}`;
