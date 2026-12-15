import React from "react";
import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import ProductLabPage from "./pages/ProductLabPage";
import ProductDetailPage from "./pages/ProductDetailPage";
import ComponentLibraryPage from "./pages/ComponentLibraryPage";

const App: React.FC = () => {
  return (
    <Routes>

      {/* Home */}
      <Route path="/" element={<Home />} />

       {/* Product Lab */}
      <Route path="/product-lab/" element={<ProductLabPage />} />

      {/* Product Detail */}
      <Route path="/product-lab/:id" element={<ProductDetailPage />} />

      {/* Component Library */}
      <Route path="/components/" element={<ComponentLibraryPage />} />
     
    </Routes>
  );
};

export default App;
