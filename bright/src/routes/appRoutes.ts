import { createElement } from "react";
import { Navigate, useLocation } from "react-router-dom";
import type { AppRoute } from "../types/route";
import { Home, AboutUs, Dubai, Thailand, Rajasthan, Packages, PackageDetail, Enquiry, Contact, ServiceDetail, NotFound } from "../pages";

import { StoriesPage, StoryDetailPage } from "../pages/home/dashboard/stories/StoryPages";
import Terms from "../pages/legal/Terms";
import PrivacyPolicy from "../pages/legal/PrivacyPolicy";

function LegacyJaipurRoute() {
  const { search, hash } = useLocation();
  return createElement(Navigate, { to: { pathname: "/rajasthan", search, hash }, replace: true });
}

export const appRoutes: AppRoute[] = [
  { index: true, element: Home },
  { path: "about", element: AboutUs },
  { path: "dubai", element: Dubai },
  { path: "thailand", element: Thailand },
  { path: "rajasthan", element: Rajasthan },
  { path: "jaipur", element: LegacyJaipurRoute },
  { path: "packages", element: Packages },
  { path: "packages/:id", element: PackageDetail },
  { path: "experiences", element: Packages },
  { path: "enquiry", element: Enquiry },
  { path: "services/:slug", element: ServiceDetail },
  { path: "stories", element: StoriesPage },
  { path: "stories/:id", element: StoryDetailPage },
  { path: "contact", element: Contact },
  { path: "terms", element: Terms },
  { path: "privacy-policy", element: PrivacyPolicy },
  { path: "*", element: NotFound },
];
