import { useState } from "react";
import { Link } from "react-router-dom";
import Hero from "../components/Hero";
import Marquee from "../components/Marquee";
import Reveal from "../components/Reveal";
import SmartImage from "../components/SmartImage";
import CarCard from "../components/CarCard";
import CarModal from "../components/CarModal";
import Testimonials from "../components/Testimonials";
import ContactForm from "../components/ContactForm";
import { CARS } from "../data/cars";
import { GALLERY } from "../data/images";
import { ADDRESS, EMAIL, HOURS, PHONE, PHONE_DISPLAY, whatsapp } from "../data/site";
import { btnGold, btnOutlineDark, eyebrow, heading } from "../data/ui";

const POINTS = [
  ["جزئیات شفاف", "موتور، سال، کیلومتراژ و گیربکس هر موتر، بدون پنهان‌کاری."],
  ["تماس مستقیم", "بدون فورم و واسطه؛ مستقیم با فروشنده در واتساپ صحبت کن."],
  ["بازدید حضوری", "پیش از تصمیم، موتر را از نزدیک ببین و بررسی کن."],
];

export default function Home() {
  const [car, setCar] = useState(null);
  const featured = ["porsche-911", "prado", "corolla"]
    .map((id) => CARS.find((c) => c.id === id))
    .filter(Boolean);

  return (
    <>
      <Hero />
      <Marquee />

      <section className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-24 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <div className="relative">
            <div className="absolute -inset-3 rounded-[2rem] border border-gold/40" aria-hidden="true" />
            <div className="relative overflow-hidden rounded-[2rem]">
              <SmartImage
                id="1549317661-bd32c8ce0db2"
                alt="موتر در جاده"
                className="h-80 w-full object-cover transition duration-700 hover:scale-105 md:h-[30rem]"
              />
            </div>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <span className={eyebrow}>
              <span className="h-px w-8 bg-gold" />
              درباره ما
            </span>
            <h2 className={`${heading} mt-4 text-ink`}>نمایشگاهی که کار را ساده نگه می‌دارد</h2>
            <p className="mt-5 max-w-md leading-8 text-ink/60">
              در آریانا موترز هر موتر پیش از نمایش بررسی می‌شود تا با خیال راحت انتخاب کنی.
            </p>
          </Reveal>

          {POINTS.map(([title, text], i) => (
            <Reveal key={title} delay={i * 120} className="mt-7 border-s-2 border-gold ps-5">
              <h3 className="font-display text-lg font-bold text-ink">{title}</h3>
              <p className="mt-1 text-sm leading-7 text-ink/55">{text}</p>
            </Reveal>
          ))}

          <Reveal delay={200} className="mt-9">
            <Link to="/about" className={btnOutlineDark}>
              بیشتر بدانید
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="bg-cream-deep py-24">
        <div className="mx-auto max-w-7xl px-5">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <Reveal>
              <span className={eyebrow}>
                <span className="h-px w-8 bg-gold" />
                مجموعه
              </span>
              <h2 className={`${heading} mt-4 text-ink`}>موترهای منتخب</h2>
            </Reveal>
            <Reveal delay={120}>
              <Link
                to="/collection"
                className="text-sm font-bold text-gold-dark transition hover:text-ink"
              >
                دیدن همه موترها ←
              </Link>
            </Reveal>
          </div>

          <div className="mt-10 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((c, i) => (
              <Reveal key={c.id} delay={i * 120}>
                <CarCard car={c} onSelect={setCar} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Reveal>
            <span className={eyebrow}>
              <span className="h-px w-8 bg-gold" />
              گالری
            </span>
            <h2 className={`${heading} mt-4 text-ink`}>چند قدم نزدیک‌تر</h2>
          </Reveal>
          <Reveal delay={120}>
            <Link
              to="/gallery"
              className="text-sm font-bold text-gold-dark transition hover:text-ink"
            >
              همه تصاویر ←
            </Link>
          </Reveal>
        </div>

        <div className="mt-10 grid auto-rows-[9rem] grid-cols-2 gap-3 md:auto-rows-[13rem] md:grid-cols-4">
          {GALLERY.slice(0, 4).map((id, i) => (
            <Reveal
              key={id}
              delay={i * 100}
              className={`overflow-hidden rounded-2xl ${
                i === 0 ? "col-span-2 row-span-2" : i === 3 ? "col-span-2" : ""
              }`}
            >
              <SmartImage
                id={id}
                alt={`تصویر موتر ${i + 1}`}
                className="h-full w-full object-cover transition duration-700 hover:scale-110"
              />
            </Reveal>
          ))}
        </div>
      </section>

      <Testimonials />

      <section id="contact" className="bg-ink py-24 text-white">
        <div className="mx-auto grid max-w-7xl items-start gap-12 px-5 lg:grid-cols-2">
          <div>
            <Reveal>
              <span className={eyebrow}>
                <span className="h-px w-8 bg-gold" />
                تماس
              </span>
              <h2 className={`${heading} mt-4`}>موتر مورد علاقه‌ات را پیدا کردی؟</h2>
              <p className="mt-5 max-w-md leading-8 text-white/65">
                فورم را پر کن تا پیامت مستقیم به ایمیل ما برسد، یا همین حالا در واتساپ با ما
                صحبت کن. سریع جواب می‌دهیم.
              </p>
            </Reveal>

            <Reveal delay={120} className="mt-9 space-y-4">
              <a href={`tel:+${PHONE}`} className="flex items-center justify-between gap-4 border-b border-white/10 pb-4 transition hover:text-gold-light">
                <span className="text-sm text-white/50">شماره تماس</span>
                <span dir="ltr" className="font-bold">{PHONE_DISPLAY}</span>
              </a>
              <a href={`mailto:${EMAIL}`} className="flex items-center justify-between gap-4 border-b border-white/10 pb-4 transition hover:text-gold-light">
                <span className="text-sm text-white/50">ایمیل</span>
                <span dir="ltr" className="break-all font-bold">{EMAIL}</span>
              </a>
              <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-4">
                <span className="text-sm text-white/50">آدرس</span>
                <span className="text-end font-bold">{ADDRESS}</span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span className="text-sm text-white/50">ساعات کاری</span>
                <span className="text-end font-bold">{HOURS}</span>
              </div>
            </Reveal>

            <Reveal delay={200} className="mt-8 flex flex-wrap gap-3">
              <a
                href={whatsapp("سلام، می‌خواهم درباره موترها معلومات بگیرم.")}
                target="_blank"
                rel="noreferrer"
                className={btnGold}
              >
                پیام در واتساپ
              </a>
              <Link
                to="/contact"
                className="inline-flex items-center rounded-full px-4 py-3 text-sm font-bold text-gold-light transition hover:text-white"
              >
                صفحه تماس کامل ←
              </Link>
            </Reveal>
          </div>

          <Reveal delay={150}>
            <ContactForm />
          </Reveal>
        </div>
      </section>

      {car && <CarModal car={car} onClose={() => setCar(null)} />}
    </>
  );
}
