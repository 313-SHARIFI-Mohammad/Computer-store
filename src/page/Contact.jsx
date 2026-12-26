import { useState } from "react";
import site from "../data/site.json";
import { whatsapp } from "../lib/format";
import { useShop } from "../context/shop";
import PageHeader from "../components/PageHeader";
import Reveal from "../components/Reveal";

export default function Contact() {
  const { notify } = useShop();
  const [form, setForm] = useState({ name: "", phone: "", message: "" });
  const [sent, setSent] = useState(false);
  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.message.trim()) {
      notify("لطفاً نام و پیام خود را وارد کنید");
      return;
    }
    try {
      const saved = JSON.parse(localStorage.getItem("313sharifi_messages") || "[]");
      saved.push({ ...form, date: new Date().toISOString() });
      localStorage.setItem("313sharifi_messages", JSON.stringify(saved));
    } catch {
      setSent(true);
    }
    setSent(true);
    notify("پیام شما با موفقیت ثبت شد");
  };

  const info = [
    ["نشانی", site.contact.address],
    ["تلفن", site.contact.phone],
    ["ایمیل", site.contact.email],
    ["ساعات کار", site.contact.hours],
  ];

  return (
    <>
      <PageHeader title={site.contact.title} subtitle={site.contact.subtitle} />

      <main className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-2">
          <Reveal>
            <div className="space-y-4">
              {info.map(([label, value]) => (
                <div key={label} className="rounded-2xl border border-neutral-800 bg-neutral-900 p-5">
                  <p className="text-sm font-bold text-amber-200">{label}</p>
                  <p className="mt-2 text-neutral-300">{value}</p>
                </div>
              ))}
              <a
                href={whatsapp("سلام، می‌خواهم درباره محصولات 313-SHARIFI پرسش کنم.", site.contact.whatsapp)}
                target="_blank"
                rel="noreferrer"
                className="block rounded-2xl bg-amber-200 p-5 text-center font-bold text-neutral-950 transition hover:bg-amber-100 active:scale-95"
              >
                گفتگوی مستقیم در واتساپ
              </a>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="rounded-3xl border border-neutral-800 bg-neutral-900 p-6 sm:p-8">
              <h2 className="display text-2xl font-bold">{site.contact.formTitle}</h2>
              <p className="mt-2 text-sm text-neutral-400">{site.contact.formNote}</p>
              {sent ? (
                <p className="rise mt-8 rounded-2xl border border-amber-200 p-5 text-amber-200">
                  با تشکر! پیام شما ثبت شد. برای پاسخ سریع‌تر می‌توانید از واتساپ نیز استفاده کنید.
                </p>
              ) : (
                <form onSubmit={submit} className="mt-6 space-y-4">
                  <input name="name" value={form.name} onChange={update} placeholder="نام شما" aria-label="نام" className="w-full rounded-full border border-neutral-700 bg-neutral-950 px-5 py-3 text-sm outline-none focus:border-amber-200" />
                  <input name="phone" value={form.phone} onChange={update} placeholder="شماره تماس (اختیاری)" aria-label="شماره تماس" className="w-full rounded-full border border-neutral-700 bg-neutral-950 px-5 py-3 text-sm outline-none focus:border-amber-200" />
                  <textarea name="message" value={form.message} onChange={update} rows="5" placeholder="پیام خود را بنویسید..." aria-label="پیام" className="w-full rounded-3xl border border-neutral-700 bg-neutral-950 px-5 py-3 text-sm outline-none focus:border-amber-200" />
                  <button type="submit" className="w-full rounded-full bg-amber-200 py-3.5 font-bold text-neutral-950 transition hover:bg-amber-100 active:scale-95">ارسال پیام</button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </main>
    </>
  );
}
