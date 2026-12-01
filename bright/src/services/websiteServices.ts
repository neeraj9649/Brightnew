import { useEffect, useState } from "react";
import { LuBed, LuCar, LuCompass, LuIdCard, LuMapPin, LuPlane, LuWaves } from "react-icons/lu";

const icons = {
  flights: LuPlane, hotels: LuBed, tours: LuMapPin, transfers: LuCar,
  activities: LuWaves, visa: LuIdCard, general: LuCompass,
};

export type ServiceKind = keyof typeof icons;

export interface WebsiteService {
  slug: string;
  kind: ServiceKind;
  title: string;
  description: string;
  image: string;
  secondary_image: string;
  offers: { title: string; description: string; image?: string }[];
  benefits: string[];
}

export const serviceApi = (import.meta.env.VITE_PUBLIC_API_URL || import.meta.env.VITE_TOURS_API_URL || "https://bp.nsiif.in").replace(/\/+$/, "");
export const servicePath = (slug: string) => `/services/${encodeURIComponent(slug)}`;
export const serviceIcon = (kind: ServiceKind) => icons[kind] || LuCompass;

export function useWebsiteServices<T>(path: string) {
  const [state, setState] = useState<{ path: string; data?: T; error?: string }>({ path });
  useEffect(() => {
    const controller = new AbortController();
    fetch(`${serviceApi}/public/services${path}`, { signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) throw new Error(response.status === 404 ? "This service is unavailable." : "Services couldn’t be loaded.");
        const payload = await response.json();
        if (payload.success !== true) throw new Error("Services couldn’t be loaded.");
        return payload.data as T;
      })
      .then((data) => { if (!controller.signal.aborted) setState({ path, data }); })
      .catch((error) => { if (!controller.signal.aborted) setState({ path, error: error.message }); });
    return () => controller.abort();
  }, [path]);

  return state.path === path ? state : { path };
}
