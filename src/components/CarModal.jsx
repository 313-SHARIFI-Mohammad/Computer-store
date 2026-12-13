import { useEffect } from "react";
import SmartImage from "./SmartImage";
import { whatsapp } from "../data/site";
import { btnGold, btnOutlineDark } from "../data/ui";

export default function CarModal({ car, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  const specs = [
    ["موتور", car.engine],
    ["سال", car.year],
    ["کیلومتراژ", car.km],
    ["گیربکس", car.gear],
  ];

  return (
    <div
      className="fade fixed inset-0 z-50 flex items-end justify-center bg-ink/80 backdrop-blur-sm md:items-center md:p-6"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={car.name}
        onClick={(e) => e.stopPropagation()}
        className="rise max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-t-[2rem] bg-cream md:rounded-[2rem]"
      >
        <div className="relative">
          <SmartImage
            id={car.image}
            alt={car.name}
            eager
            className="h-64 w-full object-cover md:h-80"
          />
          <button
            type="button"
            autoFocus
            onClick={onClose}
            aria-label="بستن"
            className="absolute left-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-cream/90 text-lg text-ink backdrop-blur transition hover:bg-white"
          >
            ✕
          </button>
          <span className="absolute bottom-4 right-4 rounded-full bg-gold px-3 py-1 text-xs font-bold text-ink">
            {car.type}
          </span>
        </div>

        <div className="p-6 md:p-8">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h2 className="font-display text-2xl font-black text-ink md:text-3xl">{car.name}</h2>
              <p className="mt-1 text-ink/50">
                {car.year} · {car.km}
              </p>
            </div>
            <p className="font-display text-2xl font-black text-gold-dark">{car.price}</p>
          </div>

          <dl className="mt-6 grid grid-cols-2 gap-3">
            {specs.map(([label, value]) => (
              <div key={label} className="rounded-2xl border border-ink/5 bg-white p-4">
                <dt className="text-xs font-medium text-ink/45">{label}</dt>
                <dd className="mt-1 font-bold text-ink">{value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <a
              href={whatsapp(
                `سلام، به ${car.name} (${car.year}) علاقه دارم. آیا هنوز موجود است؟`,
              )}
              target="_blank"
              rel="noreferrer"
              className={`${btnGold} flex-1`}
            >
              پرسش درباره این موتر در واتساپ
            </a>
            <button type="button" onClick={onClose} className={btnOutlineDark}>
              بستن
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
