import type { AppRoute } from "../types/route";
import { Home, AboutUs, Dubai, Thailand, Jaipur, Packages, PackageDetail, Enquiry, Contact, ServiceDetail, NotFound } from "../pages";

import { StoriesPage, StoryDetailPage } from "../pages/home/dashboard/stories/StoryPages";

export const appRoutes: AppRoute[] = [
  { index: true, element: Home },
  { path: "about", element: AboutUs },
  { path: "dubai", element: Dubai },
  { path: "thailand", element: Thailand },
  { path: "jaipur", element: Jaipur },
  { path: "packages", element: Packages },
  { path: "packages/:id", element: PackageDetail },
  { path: "experiences", element: Packages },
  { path: "enquiry", element: Enquiry },
  { path: "services/:slug", element: ServiceDetail },
  { path: "stories", element: StoriesPage },
  { path: "stories/:id", element: StoryDetailPage },
  { path: "contact", element: Contact },
  { path: "*", element: NotFound },
];
