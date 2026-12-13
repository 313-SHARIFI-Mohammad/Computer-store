import { Link } from "react-router-dom";
import Reveal from "./Reveal";
import { ADDRESS, HOURS, whatsapp } from "../data/site";
import { btnGold, btnOutlineLight } from "../data/ui";

export default function CtaBanner() {
  return (
    <section className="relative overflow-hidden bg-ink px-5 py-24 text-center text-white md:py-32">
      <div
        className="pointer-events-none absolute -top-40 right-1/2 h-96 w-96 translate-x-1/2 rounded-full bg-gold/20 blur-[120px]"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-2xl">
        <Reveal>
          <p className="text-sm font-bold text-gold">آریانا موترز</p>
          <h2 className="mt-4 font-display text-4xl font-black leading-[1.2] md:text-5xl">
            موتر مورد علاقه‌ات را پیدا کردی؟
          </h2>
          <p className="mx-auto mt-5 max-w-md leading-8 text-white/65">
            یک پیام بفرست و ما در کمترین زمان به تو اطلاع می‌دهیم که موتر هنوز موجود است یا نه.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <a
              href={whatsapp("سلام، می‌خواهم درباره موترها معلومات بگیرم.")}
              target="_blank"
              rel="noreferrer"
              className={btnGold}
            >
              پیام در واتساپ
            </a>
            <Link to="/contact" className={btnOutlineLight}>
              صفحه تماس
            </Link>
          </div>
          <p className="mt-10 text-sm leading-7 text-white/50">
            {ADDRESS}
            <br />
            {HOURS}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
