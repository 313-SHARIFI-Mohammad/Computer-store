import { Link } from "react-router-dom";
import SmartImage from "./SmartImage";
import { ADDRESS } from "../data/site";
import { btnGold, btnOutlineLight, eyebrow } from "../data/ui";

const STATS = [
  ["۸۰+", "موتر فروخته‌شده"],
  ["۱۲", "سال تجربه"],
  ["۱۰۰٪", "اسناد قانونی"],
];

export default function Hero() {
  return (
    <section id="top" className="relative flex min-h-[100svh] items-end overflow-hidden bg-ink text-white">
      <SmartImage
        id="1544636331-e26879cd4d9b"
        alt="موتر اسپرت در نمایشگاه آریانا موترز"
        eager
        large
        className="kenburns absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-ink/20" />
      <div className="absolute inset-0 bg-gradient-to-l from-ink/70 via-transparent to-ink/30" />

      <div className="relative mx-auto w-full max-w-7xl px-5 pb-14 pt-36 md:pb-20">
        <span className={`${eyebrow} rise`}>
          <span className="h-px w-10 bg-gold" />
          نمایشگاه موترهای لوکس در کابل
        </span>

        <h1 className="rise mt-5 font-display text-5xl font-black leading-[1.1] sm:text-6xl lg:text-7xl xl:text-8xl">
          مسیر تو،
          <br />
          موتر تو،
          <br />
          <span className="text-gold-light">انتخاب تو.</span>
        </h1>

        <p className="rise mt-6 max-w-lg text-lg leading-8 text-white/75" style={{ animationDelay: ".2s" }}>
          موتر مورد علاقه‌ات را انتخاب کن، جزئیات کامل را ببین و مستقیم در واتساپ با ما در تماس شو.
        </p>

        <div className="rise mt-9 flex flex-wrap gap-3" style={{ animationDelay: ".4s" }}>
          <Link to="/collection" className={btnGold}>
            دیدن موترها
          </Link>
          <Link to="/contact" className={btnOutlineLight}>
            تماس با ما
          </Link>
        </div>

        <dl
          className="rise mt-14 grid max-w-2xl grid-cols-3 gap-4 border-t border-white/15 pt-7"
          style={{ animationDelay: ".55s" }}
        >
          {STATS.map(([value, label]) => (
            <div key={label}>
              <dt className="font-display text-3xl font-black text-gold-light md:text-4xl">{value}</dt>
              <dd className="mt-1 text-xs text-white/60 md:text-sm">{label}</dd>
            </div>
          ))}
        </dl>

        <p className="mt-6 text-xs text-white/40">{ADDRESS}</p>
      </div>
    </section>
  );
}
