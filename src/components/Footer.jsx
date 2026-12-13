import { Link } from "react-router-dom";
import {
  ADDRESS,
  EMAIL,
  HOURS,
  NAV,
  PHONE,
  PHONE_DISPLAY,
  SHOP,
  TAGLINE,
  whatsapp,
} from "../data/site";

export default function Footer() {
  return (
    <footer className="bg-ink text-cream/70">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-2">
          <Link to="/" className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-gold font-display text-lg font-black text-ink">
              آ
            </span>
            <span className="font-display text-xl font-black text-cream">
              {SHOP}
              <span className="text-gold">.</span>
            </span>
          </Link>
          <p className="mt-5 max-w-sm leading-8">{TAGLINE}. موترهای بررسی‌شده، اسناد شفاف و تماس مستقیم بدون واسطه.</p>
          <a
            href={whatsapp("سلام، می‌خواهم درباره موترها معلومات بگیرم.")}
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-flex rounded-full bg-gold px-6 py-3 text-sm font-bold text-ink transition hover:bg-gold-light"
          >
            پیام در واتساپ
          </a>
        </div>

        <div>
          <h3 className="font-display text-sm font-bold text-cream">
            صفحات
          </h3>
          <ul className="mt-5 space-y-3">
            {NAV.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="transition hover:text-gold">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm font-bold text-cream">
            تماس
          </h3>
          <ul className="mt-5 space-y-3">
            <li>{ADDRESS}</li>
            <li>
              <a href={`tel:+${PHONE}`} dir="ltr" className="inline-block transition hover:text-gold">
                {PHONE_DISPLAY}
              </a>
            </li>
            <li>
              <a href={`mailto:${EMAIL}`} dir="ltr" className="inline-block break-all transition hover:text-gold">
                {EMAIL}
              </a>
            </li>
            <li>{HOURS}</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-5 py-6 text-sm text-cream/50 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {SHOP}. تمام حقوق محفوظ است.
          </p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="transition hover:text-gold"
          >
            بازگشت به بالا ↑
          </button>
        </div>
      </div>
    </footer>
  );
}
