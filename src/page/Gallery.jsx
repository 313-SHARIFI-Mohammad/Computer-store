import { useEffect, useState } from "react";
import PageHeader from "../components/PageHeader";
import Reveal from "../components/Reveal";
import SmartImage from "../components/SmartImage";
import CtaBanner from "../components/CtaBanner";
import { GALLERY } from "../data/images";

const SPANS = [
  "col-span-2 row-span-2",
  "",
  "row-span-2",
  "",
  "col-span-2",
  "",
  "col-span-2 row-span-2",
  "",
];

function Lightbox({ index, onClose, onMove }) {
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onMove(1);
      if (e.key === "ArrowRight") onMove(-1);
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose, onMove]);

  return (
    <div
      className="fade fixed inset-0 z-50 flex items-center justify-center bg-ink/95 p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="تصویر گالری"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="بستن"
        className="absolute right-4 top-4 z-10 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-lg text-white backdrop-blur transition hover:bg-white/20"
      >
        ✕
      </button>

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onMove(-1);
        }}
        aria-label="تصویر قبلی"
        className="absolute right-3 z-10 grid h-12 w-12 place-items-center rounded-full bg-white/10 text-white backdrop-blur transition hover:bg-gold hover:text-ink md:right-8"
      >
        ›
      </button>
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onMove(1);
        }}
        aria-label="تصویر بعدی"
        className="absolute left-3 z-10 grid h-12 w-12 place-items-center rounded-full bg-white/10 text-white backdrop-blur transition hover:bg-gold hover:text-ink md:left-8"
      >
        ‹
      </button>

      <div className="max-h-[85vh] w-full max-w-5xl overflow-hidden rounded-2xl" onClick={(e) => e.stopPropagation()}>
        <SmartImage
          key={GALLERY[index]}
          id={GALLERY[index]}
          alt={`تصویر گالری ${index + 1}`}
          eager
          className="max-h-[85vh] w-full object-contain"
        />
      </div>
      <p className="absolute bottom-5 text-sm text-white/50">
        {index + 1} / {GALLERY.length}
      </p>
    </div>
  );
}

export default function Gallery() {
  const [active, setActive] = useState(null);
  const move = (step) =>
    setActive((i) => (i + step + GALLERY.length) % GALLERY.length);

  return (
    <>
      <PageHeader
        label="گالری"
        title="تصاویر موترها"
        subtitle="نگاهی به موترهای حاضر در نمایشگاه. برای دیدن تصویر بزرگ‌تر روی آن کلیک کن."
        image="1544636331-e26879cd4d9b"
      />

      <section className="mx-auto max-w-7xl px-5 py-20">
        <div className="grid auto-rows-[10rem] grid-cols-2 gap-3 md:auto-rows-[14rem] md:grid-cols-4">
          {GALLERY.map((id, i) => (
            <Reveal key={id} delay={(i % 4) * 80} className={`overflow-hidden rounded-2xl ${SPANS[i]}`}>
              <button
                type="button"
                onClick={() => setActive(i)}
                aria-label={`باز کردن تصویر ${i + 1}`}
                className="group relative block h-full w-full overflow-hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                <SmartImage
                  id={id}
                  alt={`تصویر موتر ${i + 1}`}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                />
                <span className="absolute inset-0 flex items-end justify-end bg-gradient-to-t from-ink/60 via-transparent to-transparent p-4 opacity-0 transition duration-300 group-hover:opacity-100">
                  <span className="rounded-full bg-gold px-3 py-1 text-xs font-bold text-ink">
                    بزرگ‌نمایی
                  </span>
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </section>

      <CtaBanner />

      {active !== null && (
        <Lightbox index={active} onClose={() => setActive(null)} onMove={move} />
      )}
    </>
  );
}
