import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import Brand from "./Brand";
import SearchBar from "./SearchBar";

const LINKS = [
  ["خانه", "/"],
  ["مجموعه", "/collection"],
  ["درباره ما", "/about"],
  ["تماس", "/contact"],
];

export default function Navbar() {
  const [menu, setMenu] = useState(false);
  return (
    <header className="sticky top-0 z-30 border-b border-neutral-800 bg-neutral-950">
      <nav className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3 sm:px-6">
        <Brand onClick={() => setMenu(false)} />
        <div className="mr-4 hidden gap-6 lg:flex">
          {LINKS.map(([label, to]) => (
            <NavLink
              key={to}
              to={to}
              end={to === "/"}
              className={({ isActive }) =>
                `border-b-2 border-transparent text-sm font-bold transition hover:border-amber-200 ${isActive ? "border-amber-200 text-amber-200" : ""}`
              }
            >
              {label}
            </NavLink>
          ))}
        </div>
        <div className="mr-auto hidden md:block w-72">
          <SearchBar onSearch={() => setMenu(false)} />
        </div>
        <Link to="/contact" className="hidden rounded-full bg-amber-200 px-5 py-2.5 text-sm font-bold text-neutral-950 transition hover:bg-amber-100 active:scale-95 sm:inline-block">
          تماس با ما
        </Link>
        <button onClick={() => setMenu(!menu)} aria-expanded={menu} className="rounded-full border border-neutral-700 px-4 py-2 text-sm font-bold lg:hidden">
          {menu ? "بستن" : "منو"}
        </button>
      </nav>
      <div className={`overflow-hidden transition-all duration-300 lg:hidden ${menu ? "max-h-80 visible" : "max-h-0 invisible"}`}>
        <div className="flex flex-col gap-3 px-4 pb-4">
          <div className="md:hidden">
            <SearchBar onSearch={() => setMenu(false)} />
          </div>
          {LINKS.map(([label, to]) => (
            <NavLink key={to} to={to} end={to === "/"} onClick={() => setMenu(false)} className="text-right font-bold">
              {label}
            </NavLink>
          ))}
          <Link to="/contact" onClick={() => setMenu(false)} className="rounded-full bg-amber-200 px-5 py-2.5 text-center text-sm font-bold text-neutral-950 sm:hidden">
            تماس با ما
          </Link>
        </div>
      </div>
    </header>
  );
}
