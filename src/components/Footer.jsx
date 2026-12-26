import { useState } from "react";
import { Link } from "react-router-dom";
import site from "../data/site.json";
import { whatsapp } from "../lib/format";
import { useShop } from "../context/shop";
import Brand from "./Brand";

export default function Footer() {
  const { notify } = useShop();
  const [email, setEmail] = useState("");
  const [joined, setJoined] = useState(false);
  const subscribe = (e) => {
    e.preventDefault();
    if (!/\S+@\S+\.\S+/.test(email)) {
      notify("لطفاً ایمیل معتبر وارد کنید");
      return;
    }
    try {
      localStorage.setItem("313sharifi_subscriber", email);
    } catch {
      setJoined(true);
    }
    setJoined(true);
  };

  return (
    <footer id="contact" className="bg-black/70 px-4 py-14 text-white sm:px-6">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-3">
        <div>
          <Brand />
          <p className="mt-3 text-neutral-400">{site.tagline}</p>
          <p className="mt-2 text-sm text-neutral-400">{site.contact.phone}</p>
          <p className="mt-1 text-sm text-neutral-400">{site.contact.email}</p>
          <p className="mt-1 text-sm text-neutral-400">{site.contact.address}</p>
          <a
            href={whatsapp("سلام، می‌خواهم درباره محصولات 313-SHARIFI اطلاعات بگیرم.", site.contact.whatsapp)}
            target="_blank"
            rel="noreferrer"
            className="mt-4 inline-block rounded-full border border-neutral-700 px-5 py-2 text-sm font-bold transition hover:border-amber-200 hover:text-amber-200"
          >
            گفتگو در واتساپ
          </a>
        </div>

        <div>
          <p className="display text-lg font-bold">پیوندها</p>
          <div className="mt-4 flex flex-col gap-2 text-sm text-neutral-400">
            <Link to="/" className="transition hover:text-amber-200">خانه</Link>
            <Link to="/collection" className="transition hover:text-amber-200">مجموعه محصولات</Link>
            <Link to="/collection?category=Cables%20%26%20Accessories" className="transition hover:text-amber-200">کابل و لوازم جانبی</Link>
            <Link to="/about" className="transition hover:text-amber-200">درباره ما</Link>
            <Link to="/contact" className="transition hover:text-amber-200">تماس با ما</Link>
          </div>
        </div>

        <div>
          <p className="font-bold">{site.footer.newsletter}</p>
          {joined ? (
            <p className="rise mt-3 text-amber-200">{site.footer.newsletterSuccess}</p>
          ) : (
            <form onSubmit={subscribe} className="mt-3 flex gap-2">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="ایمیل شما"
                aria-label="ایمیل شما"
                className="min-w-0 flex-1 rounded-full bg-neutral-900 px-5 py-3 text-stone-100 outline-none focus:ring-4 focus:ring-amber-200"
              />
              <button type="submit" className="rounded-full bg-amber-200 px-5 font-bold text-stone-950">عضویت</button>
            </form>
          )}
          <p className="mt-4 text-xs text-neutral-500">{site.contact.hours}</p>
        </div>
      </div>
      <div className="mx-auto mt-10 max-w-7xl border-t border-neutral-800 pt-6 text-xs text-neutral-500">
        © {new Date().getFullYear()} {site.name}. {site.footer.rights}
      </div>
    </footer>
  );
}
