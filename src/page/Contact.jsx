import PageHeader from "../components/PageHeader";
import Reveal from "../components/Reveal";
import ContactForm from "../components/ContactForm";
import { ADDRESS, EMAIL, HOURS, PHONE, PHONE_DISPLAY, whatsapp } from "../data/site";
import { btnGold, eyebrow, heading } from "../data/ui";

function Icon({ children }) {
  return (
    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gold/10 text-gold-dark">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-5 w-5"
        aria-hidden="true"
      >
        {children}
      </svg>
    </span>
  );
}

const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ADDRESS)}`;

const INFO = [
  {
    title: "آدرس نمایشگاه",
    value: ADDRESS,
    href: MAPS_URL,
    external: true,
    icon: (
      <>
        <path d="M12 21s-7-5.6-7-11a7 7 0 1 1 14 0c0 5.4-7 11-7 11Z" />
        <circle cx="12" cy="10" r="2.5" />
      </>
    ),
  },
  {
    title: "شماره تماس",
    value: PHONE_DISPLAY,
    href: `tel:+${PHONE}`,
    ltr: true,
    icon: (
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.8 2Z" />
    ),
  },
  {
    title: "ایمیل",
    value: EMAIL,
    href: `mailto:${EMAIL}`,
    ltr: true,
    icon: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </>
    ),
  },
  {
    title: "ساعات کاری",
    value: HOURS,
    icon: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </>
    ),
  },
];

const FAQ = [
  [
    "آیا موترها سند قانونی دارند؟",
    "بله. تمام موترهای ما با اسناد کامل و قانونی فروخته می‌شوند و در مراحل انتقال سند هم با تو همکاری می‌کنیم.",
  ],
  [
    "آیا امکان معاوضه وجود دارد؟",
    "بله. موتر فعلی تو را ارزیابی می‌کنیم و می‌توانی آن را با موتر دلخواهت معاوضه کنی.",
  ],
  [
    "آیا می‌توانم پیش از خرید تست کنم؟",
    "بله. در واتساپ وقت بگیر و موتر را از نزدیک ببین و تست کن. ما پیش از تصمیم‌گیری کامل در خدمت تو هستیم.",
  ],
  [
    "آیا قیمت‌ها قابل مذاکره است؟",
    "قیمت‌ها رقابتی و منصفانه تعیین می‌شوند. برای خرید نقدی تخفیف‌های ویژه در نظر گرفته می‌شود.",
  ],
  [
    "آیا موترها ضمانت دارند؟",
    "هر موتر پیش از نمایش بررسی فنی می‌شود. شرایط ضمانت بسته به نوع موتر متفاوت است؛ جزئیات را در واتساپ از ما بپرس.",
  ],
];

export default function Contact() {
  return (
    <>
      <PageHeader
        label="تماس"
        title="با ما در تماس شو"
        subtitle="برای معلومات بیشتر، قیمت و هماهنگی بازدید حضوری، فورم را پر کن یا مستقیماً در واتساپ پیام بفرست."
        image="1555215695-3004980ad54e"
      />

      <section id="contact" className="mx-auto max-w-7xl px-5 py-20">
        <div className="grid gap-10 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Reveal>
              <span className={eyebrow}>
                <span className="h-px w-8 bg-gold" />
                معلومات تماس
              </span>
              <h2 className={`${heading} mt-4 text-ink`}>در خدمت تو هستیم</h2>
              <p className="mt-4 leading-8 text-ink/60">
                هر روز از شنبه تا پنجشنبه در نمایشگاه حاضر هستیم. پیش از آمدن، در واتساپ هماهنگ
                کن تا موتر مورد نظرت آماده باشد.
              </p>
            </Reveal>

            <div className="mt-8 space-y-4">
              {INFO.map((item, i) => (
                <Reveal key={item.title} delay={i * 100}>
                  <div className="flex items-start gap-4 rounded-2xl border border-ink/5 bg-white p-5 shadow-sm">
                    <Icon>{item.icon}</Icon>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-ink/40">{item.title}</p>
                      {item.href ? (
                        <a
                          href={item.href}
                          dir={item.ltr ? "ltr" : undefined}
                          target={item.external ? "_blank" : undefined}
                          rel={item.external ? "noreferrer" : undefined}
                          className="mt-1 inline-block break-all font-bold text-ink transition hover:text-gold-dark"
                        >
                          {item.value}
                          {item.external && <span className="ms-1 text-xs text-gold-dark">(مسیریابی)</span>}
                        </a>
                      ) : (
                        <p className="mt-1 font-bold leading-7 text-ink">{item.value}</p>
                      )}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={200} className="mt-6">
              <a
                href={whatsapp("سلام، می‌خواهم درباره موترها معلومات بگیرم.")}
                target="_blank"
                rel="noreferrer"
                className={`${btnGold} w-full`}
              >
                گفتگوی سریع در واتساپ
              </a>
            </Reveal>
          </div>

          <Reveal delay={120} className="lg:col-span-3">
            <ContactForm />
          </Reveal>
        </div>
      </section>

      <section className="bg-cream-deep py-20">
        <div className="mx-auto max-w-4xl px-5">
          <Reveal className="text-center">
            <span className={eyebrow}>سوالات متداول</span>
            <h2 className={`${heading} mt-4 text-ink`}>پاسخ سوال‌های پرتکرار</h2>
          </Reveal>

          <div className="mt-10 space-y-3">
            {FAQ.map(([question, answer], i) => (
              <Reveal key={question} delay={i * 60}>
                <details className="group list-none rounded-2xl border border-ink/5 bg-white p-5 [&::-webkit-details-marker]:hidden">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold text-ink">
                    {question}
                    <span className="text-xl text-gold transition duration-300 group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-3 text-sm leading-7 text-ink/60">{answer}</p>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
