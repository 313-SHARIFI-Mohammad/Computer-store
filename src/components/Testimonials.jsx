import Reveal from "./Reveal";
import { eyebrow, heading } from "../data/ui";

const REVIEWS = [
  {
    name: "احمد رشاد",
    role: "خریدار تویوتا کرولا",
    text: "موتر را از نزدیک دیدم، همه چیز همان‌طور بود که در واتساپ گفته بودند. سند و انتقال هم بدون مشکل انجام شد.",
  },
  {
    name: "سمیرا نظری",
    role: "خریدار کیا اسپورتیج",
    text: "برخورد بسیار محترمانه و صادقانه بود. برای اولین بار بود که موتر می‌خریدم و هیچ استرسی نداشتم.",
  },
  {
    name: "عبدالله کریمی",
    role: "خریدار تویوتا هایلوکس",
    text: "قیمت منصفانه بود و در واتساپ خیلی سریع جواب دادند. برای معاوضه هم کمک زیادی کردند.",
  },
];

function Stars() {
  return (
    <div className="flex gap-1 text-gold" aria-label="۵ از ۵ ستاره">
      {[0, 1, 2, 3, 4].map((i) => (
        <span key={i} aria-hidden="true">
          ★
        </span>
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section className="bg-cream-deep py-24">
      <div className="mx-auto max-w-7xl px-5">
        <Reveal className="text-center">
          <span className={eyebrow}>نظر مشتریان</span>
          <h2 className={`${heading} mt-4 text-ink`}>اعتماد مشتریان ما</h2>
          <p className="mx-auto mt-4 max-w-lg leading-8 text-ink/55">
            صداقت و شفافیت، مهم‌ترین سرمایه ماست. این چند نظر از کسانی است که از ما موتر خریدند.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {REVIEWS.map((review, i) => (
            <Reveal key={review.name} delay={i * 120}>
              <figure className="flex h-full flex-col justify-between rounded-[1.75rem] border border-ink/5 bg-white p-8 shadow-sm">
                <div>
                  <div className="flex items-center justify-between">
                    <Stars />
                    <span className="font-display text-4xl leading-none text-gold/30" aria-hidden="true">
                      ”
                    </span>
                  </div>
                  <blockquote className="mt-5 leading-8 text-ink/70">{review.text}</blockquote>
                </div>
                <figcaption className="mt-6 border-t border-ink/5 pt-5">
                  <p className="font-display font-bold text-ink">{review.name}</p>
                  <p className="mt-0.5 text-sm text-ink/45">{review.role}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
