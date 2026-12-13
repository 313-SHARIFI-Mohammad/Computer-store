import { useState } from "react";
import { EMAIL, SHOP, whatsapp } from "../data/site";
import { btnGold, btnOutlineDark } from "../data/ui";

const FORM_ENDPOINT = `https://formsubmit.co/ajax/${EMAIL}`;
const EMPTY = { name: "", phone: "", email: "", message: "" };

export default function ContactForm() {
  const [form, setForm] = useState(EMPTY);
  const [status, setStatus] = useState("idle");

  const update = (key) => (e) => {
    const value = e.target.value;
    setForm((f) => ({ ...f, [key]: value }));
    if (status === "success" || status === "error") setStatus("idle");
  };

  const messageText = () =>
    `سلام، نام من ${form.name || "—"} است.\nشماره تماس: ${form.phone || "—"}\nایمیل: ${form.email || "—"}\n${form.message || "می‌خواهم درباره موترها معلومات بگیرم."}`;

  const sendWhatsApp = () => {
    window.open(whatsapp(messageText()), "_blank", "noopener,noreferrer");
  };

  const submit = async (e) => {
    e.preventDefault();
    if (status === "sending") return;
    setStatus("sending");

    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          phone: form.phone,
          message: form.message,
          _subject: `پیام جدید از وبسایت ${SHOP}`,
          _template: "table",
          _captcha: "false",
        }),
      });

      if (!res.ok) throw new Error("request failed");
      setStatus("success");
      setForm(EMPTY);
    } catch {
      setStatus("error");
    }
  };

  return (
    <form
      onSubmit={submit}
      className="rounded-[2rem] border border-ink/5 bg-white p-7 shadow-xl shadow-ink/5 md:p-10"
    >
      <h3 className="font-display text-2xl font-black text-ink">پیام بفرست</h3>
      <p className="mt-2 text-sm leading-7 text-ink/50">
        پیام تو مستقیماً به ایمیل نمایشگاه ارسال می‌شود. اگر عجله داری، همین پیام را در واتساپ هم
        بفرست.
      </p>

      <div className="mt-7 grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="mb-2 block text-sm font-semibold text-ink/70">نام</span>
          <input
            type="text"
            value={form.name}
            onChange={update("name")}
            placeholder="نام و تخلص"
            required
            className="w-full rounded-xl border border-ink/10 bg-cream/60 px-4 py-3 text-sm text-ink outline-none transition placeholder:text-ink/35 focus:border-gold focus:bg-white focus:ring-2 focus:ring-gold/20"
          />
        </label>
        <label className="block">
          <span className="mb-2 block text-sm font-semibold text-ink/70">شماره تماس</span>
          <input
            type="tel"
            value={form.phone}
            onChange={update("phone")}
            placeholder="07XX XXX XXX"
            dir="ltr"
            className="w-full rounded-xl border border-ink/10 bg-cream/60 px-4 py-3 text-start text-sm text-ink outline-none transition placeholder:text-ink/35 focus:border-gold focus:bg-white focus:ring-2 focus:ring-gold/20"
          />
        </label>
      </div>

      <label className="mt-5 block">
        <span className="mb-2 block text-sm font-semibold text-ink/70">ایمیل</span>
        <input
          type="email"
          value={form.email}
          onChange={update("email")}
          placeholder="you@example.com"
          dir="ltr"
          required
          className="w-full rounded-xl border border-ink/10 bg-cream/60 px-4 py-3 text-start text-sm text-ink outline-none transition placeholder:text-ink/35 focus:border-gold focus:bg-white focus:ring-2 focus:ring-gold/20"
        />
      </label>

      <label className="mt-5 block">
        <span className="mb-2 block text-sm font-semibold text-ink/70">پیام</span>
        <textarea
          value={form.message}
          onChange={update("message")}
          rows={5}
          placeholder="کدام موتر را مد نظر داری؟"
          className="w-full resize-none rounded-xl border border-ink/10 bg-cream/60 px-4 py-3 text-sm text-ink outline-none transition placeholder:text-ink/35 focus:border-gold focus:bg-white focus:ring-2 focus:ring-gold/20"
        />
      </label>

      <div aria-live="polite" className="mt-5">
        {status === "success" && (
          <p className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-700">
            پیام تو با موفقیت ارسال شد. به‌زودی با تو تماس می‌گیریم.
          </p>
        )}
        {status === "error" && (
          <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">
            ارسال ایمیل انجام نشد. لطفاً دوباره تلاش کن یا پیام را از{" "}
            <button type="button" onClick={sendWhatsApp} className="underline">
              واتساپ
            </button>{" "}
            بفرست یا به{" "}
            <a href={`mailto:${EMAIL}`} className="underline">
              ایمیل مستقیم
            </a>{" "}
            پیام بده.
          </p>
        )}
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <button
          type="submit"
          disabled={status === "sending"}
          className={`${btnGold} flex-1 disabled:cursor-not-allowed disabled:opacity-60`}
        >
          {status === "sending" ? "در حال ارسال..." : "ارسال با ایمیل"}
        </button>
        <button type="button" onClick={sendWhatsApp} className={`${btnOutlineDark} flex-1`}>
          ارسال در واتساپ
        </button>
      </div>
    </form>
  );
}
