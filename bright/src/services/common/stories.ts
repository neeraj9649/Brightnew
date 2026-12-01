import { useEffect, useState } from "react";
import { serviceApi } from "../websiteServices";

export function useStoriesApi<T>(path: string) {
  const [state, setState] = useState<{ path: string; data?: T; error?: string }>({ path });

  useEffect(() => {
    const controller = new AbortController();
    fetch(`${serviceApi}/public/stories${path}`, { signal: controller.signal })
      .then(async (response) => {
        if (response.status === 404) throw new Error("This story is unavailable.");
        if (!response.ok) throw new Error("Traveller stories couldn’t be loaded.");
        const payload = await response.json();
        if (payload.success !== true) throw new Error("Traveller stories couldn’t be loaded.");
        return payload.data as T;
      })
      .then((data) => { if (!controller.signal.aborted) setState({ path, data }); })
      .catch((error) => { if (!controller.signal.aborted) setState({ path, error: error.message }); });
    return () => controller.abort();
  }, [path]);

  return state.path === path ? state : { path };
}

export const storyRatings = [
  { source: "google", rating: 4.6, count: "9,070+" },
  { source: "facebook", rating: 4.8, count: "1,440+" },
] as const;
