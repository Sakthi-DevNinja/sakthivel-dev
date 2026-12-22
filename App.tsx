import React, { lazy, Suspense } from "react";
import { Navigate, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";

// Other pages load only when someone opens them, so the home page stays light
const lazyPages = {
  ProductLabPage: lazy(() => import("./pages/ProductLabPage")),
  ProductDetailPage: lazy(() => import("./pages/ProductDetailPage")),
  ComponentLibraryPage: lazy(() => import("./pages/ComponentLibraryPage")),
  ComponentDetailPage: lazy(() => import("./pages/ComponentDetailPage")),
};

type Pages = Record<keyof typeof lazyPages, React.ComponentType>;

/** The build passes the pages in directly (entry-server.tsx); the browser uses the lazy ones. */
export const AppRoutes: React.FC<{ pages: Pages }> = ({ pages }) => {
  return (
    <Suspense fallback={<div className="min-h-screen bg-black" />}>
    <Routes>

      {/* Home */}
      <Route path="/" element={<Home />} />

       {/* Product Lab */}
      <Route path="/product-lab/" element={<pages.ProductLabPage />} />

      {/* Product Detail */}
      <Route path="/product-lab/:id" element={<pages.ProductDetailPage />} />

      {/* Component Library */}
      <Route path="/components/" element={<pages.ComponentLibraryPage />} />
      <Route path="/components/:id" element={<pages.ComponentDetailPage />} />

      {/* Unknown address: Netlify sends 404.html, then the visitor lands on the home page */}
      <Route path="*" element={<Navigate to="/" replace />} />

    </Routes>
    </Suspense>
  );
};

const App: React.FC = () => <AppRoutes pages={lazyPages} />;

export default App;
