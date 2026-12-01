import { Helmet } from "react-helmet-async";
import { useLocation } from "react-router-dom";
import PackagesHeader from "./packagesHeader/PackagesHeader";
import PackageList from "./packageList/PackageList";

export default function Packages() {
  const experiences = useLocation().pathname === "/experiences";
  const title = experiences ? "Experiences" : "Holiday Packages";
  return (
    <>
      <Helmet><title>{title} — Bright Wings Travel & Tourism</title></Helmet>
      <PackagesHeader experiences={experiences} />
      <PackageList type={experiences ? "individual" : "holiday"} />
    </>
  );
}
