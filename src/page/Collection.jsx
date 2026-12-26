import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import data from "../data/products.json";
import site from "../data/site.json";
import { toFa } from "../lib/format";
import { useShop } from "../context/shop";
import PageHeader from "../components/PageHeader";
import ProductCard from "../components/ProductCard";
import Reveal from "../components/Reveal";
import SearchBar from "../components/SearchBar";

const PRICES = [
  ["all", "همه قیمت‌ها"],
  ["under10", "تا AFN ۱۰٬۰۰۰"],
  ["10to50", "AFN ۱۰٬۰۰۰ تا ۵۰٬۰۰۰"],
  ["50to150", "AFN ۵۰٬۰۰۰ تا ۱۵۰٬۰۰۰"],
  ["over150", "بیش از AFN ۱۵۰٬۰۰۰"],
];

const SUGGESTIONS = ["Laptops", "Cable", "Charger", "USB-C", "Gaming", "HDMI", "کابل", "شارژر"];

const inRange = (price, range) => {
  if (range === "under10") return price < 10000;
  if (range === "10to50") return price >= 10000 && price < 50000;
  if (range === "50to150") return price >= 50000 && price < 150000;
  if (range === "over150") return price >= 150000;
  return true;
};

export default function Collection() {
  const { products, query, applySearch, resetSearch } = useShop();
  const [params] = useSearchParams();
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [type, setType] = useState("All");
  const [range, setRange] = useState("all");
  const [sort, setSort] = useState("featured");

  const urlCategory = params.get("category");
  const category = selectedCategory ?? (urlCategory && data.categories.includes(urlCategory) ? urlCategory : "All");
  const types = data.types[category];
  const q = query.trim().toLowerCase();

  const list = products
    .filter((p) => (category === "All" || p.category === category) && (type === "All" || p.type === type))
    .filter((p) => inRange(p.price, range))
    .filter((p) => !q || `${p.name} ${p.category} ${p.type} ${p.specs} ${p.keywords} ${p.badge || ""}`.toLowerCase().includes(q))
    .sort((a, b) => (sort === "low" ? a.price - b.price : sort === "high" ? b.price - a.price : a.id.localeCompare(b.id)));

  const reset = () => {
    resetSearch();
    setSelectedCategory(null);
    setType("All");
    setRange("all");
    setSort("featured");
  };

  const pickCategory = (c) => {
    setSelectedCategory(c);
    setType("All");
  };

  return (
    <>
      <PageHeader title="مجموعه محصولات" subtitle={site.shop.subtitle} />

      <main className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="mx-auto max-w-xl">
          <SearchBar extra="w-full" />
          <div className="mt-3 flex flex-wrap justify-center gap-2">
            {SUGGESTIONS.map((s) => (
              <button key={s} onClick={() => applySearch(query === s ? "" : s)} className={`rounded-full px-3 py-1 text-xs transition ${query === s ? "bg-amber-200 text-neutral-950 font-bold" : "border border-neutral-800 text-neutral-400 hover:border-amber-200 hover:text-amber-200"}`}>
                {s}
              </button>
            ))}
          </div>
          <p className="mt-2 text-center text-xs text-neutral-500">جستجو ۳ ثانیه پس از توقف تایپ اعمال می‌شود</p>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-y border-neutral-800 py-5">
          <div className="flex flex-wrap gap-2">
            {data.categories.map((c) => (
              <button key={c} onClick={() => pickCategory(c)} className={`rounded-full px-5 py-2 text-sm font-bold transition ${category === c ? "bg-amber-200 text-neutral-950" : "border border-neutral-700 hover:border-amber-200"}`}>
                {c}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <select value={range} onChange={(e) => setRange(e.target.value)} aria-label="فیلتر قیمت" className="rounded-full border border-neutral-700 bg-neutral-900 px-4 py-2 text-sm">
              {PRICES.map(([v, label]) => <option key={v} value={v}>{label}</option>)}
            </select>
            <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="مرتب‌سازی محصولات" className="rounded-full border border-neutral-700 bg-neutral-900 px-4 py-2 text-sm">
              <option value="featured">پیشنهادی</option>
              <option value="low">قیمت: کم به زیاد</option>
              <option value="high">قیمت: زیاد به کم</option>
            </select>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-2">
          <span className="ml-2 text-xs font-bold text-neutral-500">نوع:</span>
          {types.map((t) => (
            <button key={t} onClick={() => setType(t)} className={`rounded-full px-4 py-1.5 text-xs font-bold transition ${type === t ? "border border-amber-200 text-amber-200" : "border border-neutral-800 text-neutral-400 hover:border-neutral-600"}`}>
              {t}
            </button>
          ))}
        </div>

        <p className="mt-6 text-sm text-neutral-400">{toFa(list.length)} محصول یافت شد</p>

        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((p, i) => (
            <Reveal key={p.id} delay={(i % 3) * 90}>
              <ProductCard product={p} />
            </Reveal>
          ))}
        </div>

        {!list.length && (
          <div className="py-16 text-center">
            <p className="mb-4">{site.shop.empty}</p>
            <button onClick={reset} className="font-bold underline">{site.shop.reset}</button>
          </div>
        )}
      </main>
    </>
  );
}
