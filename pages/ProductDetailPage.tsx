import React from "react";
import { useParams, useNavigate, Navigate } from "react-router-dom";
import { PRODUCTS, PERSON_NAME } from "../constants";
import { ProductDetailView } from "../components/ProductDetailView";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { usePageMeta } from "../components/usePageMeta";

const ProductDetailPage: React.FC = () => {

  const { id } = useParams();
  const navigate = useNavigate();

  const product = PRODUCTS.find(p => p.id === id && !p.teaser);

  usePageMeta({
    title: product ? `${product.name} case study | Sakthivel S` : "Product Lab | Sakthivel S",
    description: product ? `${product.tagline} ${product.description}` : "",
    path: product ? `/product-lab/${product.id}/` : "/product-lab/",
  });

  if (!product) {
    return <Navigate to="/product-lab/" replace />;
  }

  return (
    <div className="relative z-10 min-h-screen flex flex-col bg-black">

      <Navbar
        scrolled={true}
        name={PERSON_NAME}
        onHomeClick={() => navigate("/")}
        onLabClick={() => navigate("/product-lab/")}
      />

      <div className="grow">
        <ProductDetailView product={product} />
      </div>

      <Footer />

    </div>
  );
};

export default ProductDetailPage;