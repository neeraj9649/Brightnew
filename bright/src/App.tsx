import { BrowserRouter, Route as RouterRoute, Routes } from "react-router-dom";
import { Toaster } from "sonner";

import MainLayout from "./layout/MainLayout";
import RenderRoutes from "./routes/RenderRoutes";
import RouteErrorBoundary from "./components/RouteErrorBoundary";
import { appRoutes } from "./routes/appRoutes";

const App = () => {
  return (
    <BrowserRouter>
      <Toaster position="top-right" duration={3000} visibleToasts={3} closeButton richColors theme="light" />
      <RouteErrorBoundary>
        <Routes>
          <RouterRoute element={<MainLayout />}>
            {RenderRoutes(appRoutes)}
          </RouterRoute>
        </Routes>
      </RouteErrorBoundary>
    </BrowserRouter>
  );
};

export default App;
