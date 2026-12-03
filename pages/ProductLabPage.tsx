import React from "react";
import { ProductLab } from "../components/ProductLab";
import { PRODUCTS, PERSON_NAME } from "../constants";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";

const ProductLabPage: React.FC = () => {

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

        <main className="max-w-6xl mx-auto py-40 px-6 grow">

          <div className="text-center mb-24">

            <h2 className="mono text-blue-500 text-sm uppercase tracking-[0.25em] mb-8">
              The Product Lab
            </h2>

            <h1 className="text-6xl md:text-8xl font-bold tracking-tighter text-gradient leading-tight mb-8">
              My Products
            </h1>

            <p className="text-xl text-neutral-400 font-light max-w-2xl mx-auto">
              Products I design and build on my own,
              from idea to launch.
            </p>

          </div>

          {PRODUCTS.length === 0 ? (
            <div className="glass p-12 md:p-20 rounded-[3rem] text-center border-blue-500/10 max-w-3xl mx-auto">
              <span className="mono text-blue-500 text-xs uppercase tracking-[0.3em] block mb-6">Coming Soon</span>
              <h3 className="text-3xl md:text-5xl font-bold tracking-tight mb-6">Products in the making</h3>
              <p className="text-lg text-neutral-400 font-light leading-relaxed mb-10">
                I'm currently building my own products. They will be showcased here soon.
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
