import { useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import WhatsAppFab from "./components/WhatsAppFab";
import Home from "./page/Home";
import About from "./page/About";
import Collection from "./page/Collection";
import Gallery from "./page/Gallery";
import Contact from "./page/Contact";
import { SHOP } from "./data/site";

const TITLES = {
  "/": "نمایشگاه موتر در کابل",
  "/about": "درباره ما",
  "/collection": "موترهای موجود",
  "/gallery": "گالری تصاویر",
  "/contact": "تماس با ما",
};

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
    const page = TITLES[pathname] ?? "نمایشگاه موتر در کابل";
    document.title = `${page} | ${SHOP}`;
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <div className="min-h-screen bg-cream font-sans text-ink">
      <ScrollToTop />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/collection" element={<Collection />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <Footer />
      <WhatsAppFab />
    </div>
  );
}
