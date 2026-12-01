import { Suspense, memo } from "react";
import { Route } from "react-router-dom";
import { AppRoute } from "../types/route";
import "./RenderRoutes.css";
import Ring from "../components/Loader/Ring";

// static paths before dynamic ones (":id")
const sortRoutes = (routes: AppRoute[]): AppRoute[] =>
  [...routes].sort((a, b) => {
    const dA = a.path?.includes(":") ?? false;
    const dB = b.path?.includes(":") ?? false;
    return dA === dB ? 0 : dA ? 1 : -1;
  });

const RouteTransitionWrapper = memo(({ children }: { children: React.ReactNode }) => (
  <div className="route-transition-wrapper">{children}</div>
));
RouteTransitionWrapper.displayName = "RouteTransitionWrapper";

const RenderRoutes = (routes: AppRoute[]): React.ReactNode[] =>
  sortRoutes(routes).map((route, idx) => {
    const Component = route.element;
    const wrapped = (
      <RouteTransitionWrapper>
        <Suspense fallback={<div className="min-h-[70vh]"><Ring size={48} color="#3b82f6" /></div>}>
          <Component />
        </Suspense>
      </RouteTransitionWrapper>
    );
    if (route.index) return <Route key={`index-${idx}`} index element={wrapped} />;
    return (
      <Route key={route.path ?? `route-${idx}`} path={route.path} element={wrapped}>
        {route.children && RenderRoutes(route.children)}
      </Route>
    );
  });

export default RenderRoutes;
