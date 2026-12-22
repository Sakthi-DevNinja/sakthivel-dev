import React from "react";
import { ProductLab } from "../components/ProductLab";
import { PRODUCTS, PERSON_NAME } from "../constants";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { usePageMeta } from "../components/usePageMeta";

const ProductLabPage: React.FC = () => {
  usePageMeta({
    title: "Sakthivel S | Product Lab",
    description: "Tools and products Sakthivel S designs and builds end to end, to try new ideas. The first build is coming soon.",
    path: "/product-lab/",
  });

  const handleHomeClick = () => {
    window.location.href = "/";
  };

  const handleLabClick = () => {};

  return (
    <section id="product-lab">
      <div className="relative z-10 min-h-screen flex flex-col bg-black">

        <Navbar
          scrolled={true}
          name={PERSON_NAME}
          onHomeClick={handleHomeClick}
          onLabClick={handleLabClick}
        />

        <main id="main" className="w-full max-w-6xl mx-auto pt-40 pb-24 px-6 grow">

          <header className="mb-16 max-w-3xl">
            <p className="mono text-accent-soft text-sm mb-6">Product Lab</p>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight metallic-text leading-[1.05] mb-6">
              Products I design and build
            </h1>
            <p className="text-lg md:text-xl text-muted leading-relaxed">
              Small tools and products I build to try new ideas and show how I work: the design, the frontend, the backend and everything in between.
            </p>
          </header>

          {PRODUCTS.length === 0 ? (
            <div className="glass p-12 md:p-20 rounded-[3rem] text-center border-blue-500/10 max-w-3xl mx-auto">
              <span className="mono text-blue-500 text-xs uppercase tracking-[0.3em] block mb-6">Coming Soon</span>
              <h3 className="text-3xl md:text-5xl font-bold tracking-tight mb-6">The first build is on its way</h3>
              <p className="text-lg text-neutral-400 font-light leading-relaxed mb-10">
                Each tool will be live here, with the problem it solves and how I built it.
                Meanwhile, explore my client and ERP work on the home page.
              </p>
              <a href="/#work" className="px-10 py-4 bg-white text-black font-bold rounded-full hover:scale-105 transition-all inline-block">
                View My Work
              </a>
            </div>
          ) : (
            <ProductLab
              products={PRODUCTS}
              onSelectProduct={(p) => window.location.href = `/product-lab/${p.id}/`}
            />
          )}

        </main>

      </div>

      <Footer />
    </section>
  );
};

export default ProductLabPage;
