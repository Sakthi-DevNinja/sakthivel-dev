import React, { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";

// Other pages load only when someone opens them, so the home page stays light
const ProductLabPage = lazy(() => import("./pages/ProductLabPage"));
const ProductDetailPage = lazy(() => import("./pages/ProductDetailPage"));
const ComponentLibraryPage = lazy(() => import("./pages/ComponentLibraryPage"));
const ComponentDetailPage = lazy(() => import("./pages/ComponentDetailPage"));

const App: React.FC = () => {
  return (
    <Suspense fallback={<div className="min-h-screen bg-black" />}>
    <Routes>

      {/* Home */}
      <Route path="/" element={<Home />} />

       {/* Product Lab */}
      <Route path="/product-lab/" element={<ProductLabPage />} />

      {/* Product Detail */}
      <Route path="/product-lab/:id" element={<ProductDetailPage />} />

      {/* Component Library */}
      <Route path="/components/" element={<ComponentLibraryPage />} />
      <Route path="/components/:id" element={<ComponentDetailPage />} />
     
    </Routes>
    </Suspense>
  );
};

export default App;
