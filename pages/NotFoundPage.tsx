import React from "react";
import { useNavigate } from "react-router-dom";
import { PERSON_NAME } from "../constants";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";

/** Shown for any address that has no page. Netlify sends it (dist/404.html) with a real 404 status. */
const NotFoundPage: React.FC = () => {
  const navigate = useNavigate();

  React.useEffect(() => { document.title = "Page not found | Sakthivel S"; }, []);

  return (
    <div className="relative z-10 min-h-screen flex flex-col bg-black">
      <Navbar
        scrolled={true}
        name={PERSON_NAME}
        onHomeClick={() => navigate("/")}
        onLabClick={() => navigate("/product-lab/")}
      />

      <main id="main" className="w-full max-w-6xl mx-auto pt-40 pb-24 px-6 grow">
        <div className="max-w-3xl">
          <p className="mono text-accent-soft text-sm mb-6">404</p>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight metallic-text leading-[1.05] mb-6">Page not found</h1>
          <p className="text-lg md:text-xl text-muted leading-relaxed mb-10">
            This address has no page. It may have moved, or the link may have a typo.
          </p>
          <a href="/" className="px-10 py-4 bg-white text-black font-bold rounded-full hover:scale-105 transition-all inline-block">
            Go to the home page
          </a>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default NotFoundPage;
