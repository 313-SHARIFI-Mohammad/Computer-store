import PageHeader from "../components/PageHeader";
import Reveal from "../components/Reveal";
import SmartImage from "../components/SmartImage";
import CtaBanner from "../components/CtaBanner";
import { eyebrow, heading } from "../data/ui";

const STATS = [
  ["۱۲+", "سال تجربه در بازار موتر"],
  ["۸۰+", "موتر فروخته‌شده"],
  ["۱۰۰٪", "اسناد قانونی و شفاف"],
  ["۹۰٪", "مشتریان راضی"],
];

const VALUES = [
  ["۰۱", "صداقت", "هر عیب و ویژگی موتر را پیش از فروش با تو صادقانه شریک می‌شویم."],
  ["۰۲", "کیفیت", "فقط موترهایی را نمایش می‌دهیم که از بررسی فنی ما گذشته باشند."],
  ["۰۳", "سرعت", "پاسخ‌دهی سریع در واتساپ و هماهنگی آسان برای بازدید حضوری."],
];

const CHECKS = [
  "بازرسی فنی پیش از نمایش هر موتر",
  "شفافیت کامل در کیلومتراژ و سابقه موتر",
  "کمک در انتقال سند و مراحل قانونی",
  "مشوره رایگان برای انتخاب موتر مناسب",
];

export default function About() {
  return (
    <>
      <PageHeader
        label="درباره ما"
        title="موتر خوب، با خیال راحت"
        subtitle="آریانا موترز با بیش از یک دهه تجربه در بازار موتر کابل، انتخاب موتر را برای تو ساده، شفاف و مطمئن می‌کند."
        image="1549317661-bd32c8ce0db2"
      />

      <section className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-24 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <div className="relative">
            <div className="absolute -inset-3 rounded-[2rem] border border-gold/40" aria-hidden="true" />
            <div className="relative overflow-hidden rounded-[2rem]">
              <SmartImage
                id="1494976388531-d1058494cdd8"
                alt="موتر در نمایشگاه"
                className="h-80 w-full object-cover md:h-[30rem]"
              />
            </div>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <span className={eyebrow}>
              <span className="h-px w-8 bg-gold" />
              داستان ما
            </span>
            <h2 className={`${heading} mt-4 text-ink`}>ساده، شفاف و بدون واسطه</h2>
            <p className="mt-5 leading-8 text-ink/60">
              هدف ما این است که خرید موتر در افغانستان آسان‌تر شود. به همین دلیل هر موتر را با
              جزئیات کامل معرفی می‌کنیم و تماس را مستقیم در واتساپ نگه می‌داریم تا وقت تو تلف نشود.
            </p>
          </Reveal>

          <ul className="mt-8 space-y-4">
            {CHECKS.map((item, i) => (
              <Reveal key={item} delay={i * 100} className="flex items-start gap-3">
                <span className="mt-1 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-gold/15 text-xs font-bold text-gold-dark">
                  ✓
                </span>
                <span className="text-ink/70">{item}</span>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-ink py-16 text-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-5 md:grid-cols-4">
          {STATS.map(([value, label], i) => (
            <Reveal key={label} delay={i * 100} className="text-center">
              <p className="font-display text-4xl font-black text-gold-light md:text-5xl">{value}</p>
              <p className="mt-2 text-sm text-white/55">{label}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24">
        <Reveal className="text-center">
          <span className={eyebrow}>ارزش‌های ما</span>
          <h2 className={`${heading} mt-4 text-ink`}>چرا آریانا موترز؟</h2>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {VALUES.map(([num, title, text], i) => (
            <Reveal key={title} delay={i * 120}>
              <div className="h-full rounded-[1.75rem] border border-ink/5 bg-white p-8 shadow-sm transition duration-500 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-ink/10">
                <span className="font-display text-3xl font-black text-gold/40">{num}</span>
                <h3 className="mt-4 font-display text-xl font-bold text-ink">{title}</h3>
                <p className="mt-2 leading-7 text-ink/55">{text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
