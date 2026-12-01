import { Suspense } from "react";
import { Outlet } from "react-router-dom";
import { motion } from "motion/react";

const PageSkeleton = () => (
  <div className="p-8 animate-pulse">
    <div className="h-8 w-1/3 rounded bg-gray-200 mb-6" />
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 3 }).map((_, i) => (
        <div key={i} className="h-40 rounded-lg bg-gray-200" />
      ))}
    </div>
  </div>
);

const AnimatedRoutes = () => (
  <Suspense fallback={<PageSkeleton />}>
    <motion.div initial={false} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.18, ease: "easeOut" }}>
      <Outlet />
    </motion.div>
  </Suspense>
);

export default AnimatedRoutes;
