import { useState } from "react";
import { Link } from "react-router-dom";
import data from "../data/products.json";
import site from "../data/site.json";
import { money } from "../lib/format";
import { useShop } from "../context/shop";
import Laptop from "../components/Laptop";
import ProductCard from "../components/ProductCard";
import Reveal from "../components/Reveal";

const HERO_WALLPAPER = "radial-gradient(circle at 30% 115%, #fef3c7, #b45309 28%, #1c1917 66%)";

export default function Home() {
  const { products, query, resetSearch } = useShop();
  const [category, setCategory] = useState("All");
  const [type, setType] = useState("All");
  const [sort, setSort] = useState("featured");

  const featured = products.find((p) => p.id === "precision-5680") || products[0];
  const types = data.types[category];
  const q = query.trim().toLowerCase();

  const list = products
    .filter((p) => (category === "All" || p.category === category) && (type === "All" || p.type === type))
    .filter((p) => !q || `${p.name} ${p.category} ${p.type} ${p.specs} ${p.keywords}`.toLowerCase().includes(q))
    .sort((a, b) => (sort === "low" ? a.price - b.price : sort === "high" ? b.price - a.price : a.id.localeCompare(b.id)))
    .slice(0, 8);

  const pickCategory = (c) => {
    setCategory(c);
    setType("All");
  };

  return (
    <>
      <section className="overflow-hidden px-4 pb-16 pt-16 text-center sm:px-6 sm:pt-24">
        <div className="rise">
          <h1 className="display mx-auto max-w-4xl text-4xl font-light leading-tight sm:text-7xl">{site.hero.title}</h1>
          <p className="mx-auto mt-6 max-w-xl text-base text-neutral-400 sm:text-lg">{site.hero.subtitle}</p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <Link to="/collection" className="rounded-full bg-amber-200 px-8 py-3.5 font-bold text-neutral-950 transition hover:bg-amber-100 active:scale-95">{site.hero.primary}</Link>
            <Link to={`/product/${featured.id}`} className="rounded-full border border-neutral-700 px-8 py-3.5 font-bold transition hover:border-amber-200 active:scale-95">{site.hero.secondary} · {featured.name}</Link>
          </div>
        </div>
        <Laptop model={featured} wallpaper={HERO_WALLPAPER} />
        <p className="mt-6 text-sm text-neutral-400">{featured.specs}. {money(featured.price)}</p>
        <Link to={`/product/${featured.id}`} className="mt-3 inline-block text-sm font-bold text-amber-200 underline-offset-4 hover:underline">
          {featured.name} — مشاهده جزئیات
        </Link>
      </section>

      <main id="shop" className="mx-auto max-w-7xl scroll-mt-20 px-4 py-24 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="display text-3xl font-bold sm:text-4xl">{site.shop.title}</h2>
            <p className="mt-2 text-sm text-neutral-400">{site.shop.subtitle}</p>
          </div>
          <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="مرتب‌سازی محصولات" className="rounded-full border border-neutral-700 bg-neutral-900 px-4 py-2 text-sm">
            <option value="featured">پیشنهادی</option>
            <option value="low">قیمت: کم به زیاد</option>
            <option value="high">قیمت: زیاد به کم</option>
          </select>
        </div>
        <div className="mt-6 flex flex-wrap gap-2">
          {data.categories.map((c) => (
            <button key={c} onClick={() => pickCategory(c)} className={`rounded-full px-5 py-2 text-sm font-bold transition ${category === c ? "bg-amber-200 text-neutral-950" : "border border-neutral-700 hover:border-amber-200"}`}>
              {c}
            </button>
          ))}
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          {types.map((t) => (
            <button key={t} onClick={() => setType(t)} className={`rounded-full px-4 py-1.5 text-xs font-bold transition ${type === t ? "border border-amber-200 text-amber-200" : "border border-neutral-800 text-neutral-400 hover:border-neutral-600"}`}>
              {t}
            </button>
          ))}
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-2">
          {list.map((p, i) => (
            <Reveal key={p.id} delay={(i % 4) * 90}>
              <ProductCard product={p} />
            </Reveal>
          ))}
        </div>
        {!list.length && (
          <div className="py-16 text-center">
            <p className="mb-4">{site.shop.empty}</p>
            <button onClick={() => { resetSearch(); pickCategory("All"); }} className="font-bold underline">{site.shop.reset}</button>
          </div>
        )}
        <div className="mt-10 text-center">
          <Link to="/collection" className="inline-block rounded-full border border-neutral-700 px-8 py-3 text-sm font-bold transition hover:border-amber-200 hover:text-amber-200">
            {site.shop.all}
          </Link>
        </div>
      </main>

      <section id="why" className="scroll-mt-20 border-y border-neutral-800 py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <h2 className="display text-3xl font-bold sm:text-4xl">{site.why.title}</h2>
          <div className="mt-8 grid gap-8 md:grid-cols-3">
            {site.why.items.map(([title, text], i) => (
              <Reveal key={title} delay={i * 120}>
                <div className="border-t border-amber-200 pt-4">
                  <h3 className="display text-xl font-bold">{title}</h3>
                  <p className="mt-2 text-neutral-400">{text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
