import { lazy } from "react";

export const Home = lazy(() => import("./home/Home"));
export const NotFound = lazy(() => import("./not-found/NotFound"));
export const AboutUs = lazy(() => import("./home/aboutUs/AboutUs"));
export const Dubai = lazy(() => import("./home/dubai/Dubai"));
export const Rajasthan = lazy(() => import("./home/rajasthan/Rajasthan"));
export const Thailand = lazy(() => import("./home/thailand/Thailand"));
export const Packages = lazy(() => import("./home/packages/Packages"));
export const Enquiry = lazy(() => import("./home/enquiry/Enquiry"));
export const Contact = lazy(() => import("./home/contact/Contact"));
export { default as PackageDetail } from "./home/packages/detail/PackageDetail";

export const ServiceDetail = lazy(() => import("./home/services/ServiceDetail"));
