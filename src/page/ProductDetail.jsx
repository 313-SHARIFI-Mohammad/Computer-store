import { Link, useParams } from "react-router-dom";
import site from "../data/site.json";
import { img, money, onImgError, whatsapp } from "../lib/format";
import { useShop } from "../context/shop";
import ProductCard from "../components/ProductCard";
import Reveal from "../components/Reveal";

export default function ProductDetail() {
  const { id } = useParams();
  const { products } = useShop();
  const product = products.find((p) => p.id === id);

  if (!product) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-28 text-center sm:px-6">
        <h1 className="display text-3xl font-bold">محصول پیدا نشد</h1>
        <Link to="/collection" className="mt-6 inline-block rounded-full bg-amber-200 px-8 py-3 font-bold text-neutral-950">بازگشت به مجموعه</Link>
      </main>
    );
  }

  const related = products
    .filter((p) => p.id !== product.id && (p.type === product.type || p.category === product.category))
    .slice(0, 3);
  const orderText = `سلام، می‌خواهم درباره ${product.name} (${money(product.price)}) اطلاعات بیشتر بگیرم.`;

  return (
    <main className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
      <div className="mb-8 text-sm text-neutral-500">
        <Link to="/" className="hover:text-amber-200">خانه</Link> / <Link to="/collection" className="hover:text-amber-200">مجموعه</Link> / <span className="text-neutral-300">{product.name}</span>
      </div>

      <div className="grid gap-10 lg:grid-cols-2">
        <Reveal>
          <div className="overflow-hidden rounded-3xl border border-neutral-800 bg-neutral-900 p-3">
            <img src={img(product.image, 720)} onError={onImgError} alt={product.name} className="h-80 w-full rounded-2xl object-cover sm:h-[460px]" />
          </div>
        </Reveal>

        <Reveal delay={100}>
          <p className="text-sm font-bold text-amber-200">{product.category} · {product.type}</p>
          <h1 className="display mt-2 text-3xl font-bold sm:text-5xl">{product.name}</h1>
          <p className="mt-4 text-neutral-400">{product.specs}</p>
          <p className="display mt-6 text-3xl font-bold text-amber-200">{money(product.price)}</p>
          <p className="mt-2 text-xs text-neutral-500">AFN price · In stock: {product.stock} units</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href={whatsapp(orderText, site.contact.whatsapp)} target="_blank" rel="noreferrer" className="rounded-full bg-amber-200 px-8 py-3.5 font-bold text-neutral-950 transition hover:bg-amber-100 active:scale-95">پرسش از طریق واتساپ</a>
            <Link to="/contact" className="rounded-full border border-neutral-700 px-8 py-3.5 font-bold transition hover:border-amber-200 active:scale-95">تماس با ما</Link>
          </div>

          <div className="mt-10 border-t border-amber-200 pt-6">
            <h2 className="display text-xl font-bold">جزئیات و ویژگی‌ها</h2>
            <ul className="mt-4 space-y-3 text-sm text-neutral-400">
              {(product.details || []).map((detail, i) => (
                <li key={i} className="flex gap-3"><span className="text-amber-200">●</span><span>{detail}</span></li>
              ))}
            </ul>
            <p className="mt-6 rounded-2xl border border-neutral-800 bg-neutral-900 p-4 text-sm text-neutral-300">{product.warranty}</p>
          </div>
        </Reveal>
      </div>

      {related.length > 0 && (
        <section className="mt-24 border-t border-neutral-800 pt-16">
          <h2 className="display text-3xl font-bold">محصولات مشابه</h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p, i) => (
              <Reveal key={p.id} delay={i * 90}>
                <ProductCard product={p} />
              </Reveal>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
