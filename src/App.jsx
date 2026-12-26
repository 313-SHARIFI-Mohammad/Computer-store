import { useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import ShopProvider from "./context/ShopContext";
import MeteorBackground from "./components/MeteorBackground";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Toast from "./components/Toast";
import WhatsAppFab from "./components/WhatsAppFab";
import Home from "./page/Home";
import Collection from "./page/Collection";
import About from "./page/About";
import Contact from "./page/Contact";
import ProductDetail from "./page/ProductDetail";

const CSS = `
@keyframes rise{from{opacity:0;transform:translateY(24px) scale(.97)}to{opacity:1;transform:none}}
.rise{animation:rise .7s cubic-bezier(.2,.8,.2,1) both}
@keyframes float{50%{transform:translateY(-22px)}}
@keyframes glow{50%{transform:scaleX(.75);opacity:.1}}
.float{animation:float 6s ease-in-out infinite}
.glow{opacity:.22;animation:glow 6s ease-in-out infinite}
@keyframes meteor{
  0%{transform:translate3d(0,0,0) rotate(-32deg);opacity:0}
  6%{opacity:1}
  22%{opacity:.8}
  38%,100%{transform:translate3d(-42vw,28vw,0) rotate(-32deg);opacity:0}
}
@keyframes skyGlow{
  0%,100%{opacity:.5}
  50%{opacity:.95}
}
.meteor{position:absolute;height:2px;border-radius:999px;background:linear-gradient(90deg,#fff,rgba(255,255,255,0));box-shadow:0 0 12px 2px rgba(255,255,255,.45);animation:meteor 10s linear infinite;will-change:transform,opacity}
.meteor::after{content:"";position:absolute;left:-2px;top:-1px;height:4px;width:4px;border-radius:999px;background:#fff;box-shadow:0 0 10px 3px rgba(255,255,255,.7)}
.sky-glow{position:absolute;inset:-20%;background:radial-gradient(1px 1px at 12% 18%,rgba(255,255,255,.45),transparent),radial-gradient(1px 1px at 32% 8%,rgba(255,255,255,.35),transparent),radial-gradient(1px 1px at 58% 24%,rgba(255,255,255,.4),transparent),radial-gradient(1px 1px at 78% 12%,rgba(255,255,255,.35),transparent),radial-gradient(1px 1px at 88% 42%,rgba(255,255,255,.3),transparent),radial-gradient(1px 1px at 22% 52%,rgba(255,255,255,.3),transparent),radial-gradient(circle at 25% 15%,rgba(255,255,255,.08),transparent 40%),radial-gradient(circle at 75% 55%,rgba(255,255,255,.07),transparent 45%),radial-gradient(circle at 50% 90%,rgba(255,255,255,.05),transparent 40%);animation:skyGlow 10s ease-in-out infinite}
@media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
`;

function ScrollTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <ShopProvider>
      <div className="app min-h-screen bg-neutral-950 text-stone-100">
        <style>{CSS}</style>
        <MeteorBackground />
        <ScrollTop />
        <div className="relative z-10">
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/collection" element={<Collection />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/product/:id" element={<ProductDetail />} />
            <Route path="*" element={<Home />} />
          </Routes>
          <Footer />
        </div>
        <WhatsAppFab />
        <Toast />
      </div>
    </ShopProvider>
  );
}
