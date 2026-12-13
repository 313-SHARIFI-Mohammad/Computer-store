import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { NAV, SHOP, whatsapp } from "../data/site";
import { btnGold } from "../data/ui";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(() => window.scrollY > 40);
  const { pathname } = useLocation();
  const isHome = pathname === "/";
  const light = isHome && !solid && !open;

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const goTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  const linkClass = ({ isActive }) =>
    `relative text-sm font-medium transition hover:text-gold ${
      isActive ? "text-gold" : light ? "text-white/90" : "text-ink/80"
    }`;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
        light
          ? "bg-transparent"
          : "border-b border-ink/10 bg-cream/90 shadow-sm backdrop-blur"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4">
        <Link
          to="/"
          className="flex items-center gap-3"
          onClick={() => {
            setOpen(false);
            goTop();
          }}
        >
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-gold font-display text-lg font-black text-ink">
            آ
          </span>
          <span
            className={`font-display text-xl font-black ${
              light ? "text-white" : "text-ink"
            }`}
          >
            {SHOP}
            <span className="text-gold">.</span>
          </span>
        </Link>

        <div className="hidden items-center gap-9 md:flex">
          {NAV.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              className={linkClass}
              onClick={goTop}
            >
              {item.label}
            </NavLink>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <a
            href={whatsapp("سلام، یک سؤال درباره موترها داشتم.")}
            target="_blank"
            rel="noreferrer"
            className={`${btnGold} hidden md:inline-flex`}
          >
            واتساپ
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? "بستن منو" : "باز کردن منو"}
            className={`grid h-10 w-10 place-items-center rounded-xl border md:hidden ${
              light ? "border-white/30 text-white" : "border-ink/15 text-ink"
            }`}
          >
            <span className="text-lg leading-none">{open ? "✕" : "☰"}</span>
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-ink/10 bg-cream px-5 pb-6 pt-3 md:hidden">
          <div className="flex flex-col">
            {NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                onClick={() => {
                  setOpen(false);
                  goTop();
                }}
                className={({ isActive }) =>
                  `border-b border-ink/5 py-3.5 text-lg font-medium ${
                    isActive ? "text-gold" : "text-ink/80"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>
          <a
            href={whatsapp("سلام، یک سؤال درباره موترها داشتم.")}
            target="_blank"
            rel="noreferrer"
            className={`${btnGold} mt-5 w-full`}
          >
            تماس در واتساپ
          </a>
        </div>
      )}
    </header>
  );
}
