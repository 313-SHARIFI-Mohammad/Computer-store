import { useMemo, useState } from "react";
import PageHeader from "../components/PageHeader";
import Reveal from "../components/Reveal";
import CarCard from "../components/CarCard";
import CarModal from "../components/CarModal";
import CtaBanner from "../components/CtaBanner";
import { CARS, TYPES } from "../data/cars";

export default function Collection() {
  const [filter, setFilter] = useState("همه");
  const [query, setQuery] = useState("");
  const [car, setCar] = useState(null);

  const list = useMemo(() => {
    const q = query.trim();
    return CARS.filter(
      (c) => (filter === "همه" || c.type === filter) && (!q || c.name.includes(q)),
    );
  }, [filter, query]);

  return (
    <>
      <PageHeader
        label="موترها"
        title="مجموعه موترهای ما"
        subtitle="موترهای بررسی‌شده با جزئیات کامل. فیلتر کن، جستجو کن و موتر مناسب خودت را پیدا کن."
        image="1503376780353-7e6692767b70"
      />

      <section className="mx-auto max-w-7xl px-5 py-20">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2.5">
            {TYPES.map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => setFilter(type)}
                aria-pressed={filter === type}
                className={`rounded-full border px-5 py-2 text-sm font-semibold transition ${
                  filter === type
                    ? "border-gold bg-gold text-white shadow-md shadow-gold/25"
                    : "border-ink/15 text-ink/70 hover:border-gold hover:text-gold-dark"
                }`}
              >
                {type}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-72">
            <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-ink/35">
              ⌕
            </span>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="جستجوی موتر..."
              aria-label="جستجوی موتر"
              className="w-full rounded-full border border-ink/15 bg-white py-3 pe-4 ps-11 text-sm text-ink outline-none transition placeholder:text-ink/40 focus:border-gold focus:ring-2 focus:ring-gold/20"
            />
          </div>
        </div>

        <p className="mt-6 text-sm text-ink/45">
          {list.length} موتر پیدا شد
        </p>

        {list.length > 0 ? (
          <div className="mt-6 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((c, i) => (
              <Reveal key={c.id} delay={(i % 3) * 100}>
                <CarCard car={c} onSelect={setCar} />
              </Reveal>
            ))}
          </div>
        ) : (
          <div className="mt-10 rounded-[1.75rem] border border-dashed border-ink/15 bg-white py-20 text-center">
            <p className="font-display text-xl font-bold text-ink">موتری پیدا نشد</p>
            <p className="mt-2 text-sm text-ink/50">فیلتر یا عبارت جستجو را تغییر بده.</p>
            <button
              type="button"
              onClick={() => {
                setFilter("همه");
                setQuery("");
              }}
              className="mt-6 rounded-full bg-gold px-6 py-2.5 text-sm font-bold text-white transition hover:bg-gold-dark"
            >
              نمایش همه موترها
            </button>
          </div>
        )}
      </section>

      <CtaBanner />

      {car && <CarModal car={car} onClose={() => setCar(null)} />}
    </>
  );
}
