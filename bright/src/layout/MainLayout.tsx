import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import AnimatedRoutes from "../routes/AnimatedRoutes";

const MainLayout = () => {
  const { pathname } = useLocation();
  const mainRef = useRef<HTMLElement>(null);

  useEffect(() => {
    mainRef.current?.scrollTo({ top: 0 });
  }, [pathname]);

  return (
    <main ref={mainRef} className="w-full h-screen flex flex-col overflow-y-auto overflow-x-hidden scrollBar">
      <Navbar />
      <section className="flex-1 bg-white">
        <AnimatedRoutes />
      </section>
      <Footer />
    </main>
  );
};

export default MainLayout;
