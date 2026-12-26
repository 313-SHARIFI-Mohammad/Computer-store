import { Link } from "react-router-dom";
import { img, money, onImgError } from "../lib/format";

export default function ProductCard({ product }) {
  return (
    <article className="group flex h-full flex-col rounded-3xl border border-neutral-800 bg-neutral-900 p-3 transition duration-300 hover:-translate-y-1 hover:border-amber-200">
      <Link to={`/product/${product.id}`} className="relative block overflow-hidden rounded-xl bg-neutral-800">
        <img
          src={img(product.image, 360)}
          onError={onImgError}
          alt={product.name}
          loading="lazy"
          decoding="async"
          className="h-60 w-full sm:h-72 object-cover transition duration-500 group-hover:scale-110"
        />
        {product.badge && (
          <span className="absolute right-3 top-3 rounded-full bg-neutral-950/85 px-3 py-1 text-xs font-bold text-amber-200">
            {product.badge}
          </span>
        )}
      </Link>
      <div className="flex flex-1 flex-col p-2 pt-4">
        <Link to={`/product/${product.id}`}>
          <h3 className="display text-lg font-bold transition group-hover:text-amber-200">{product.name}</h3>
        </Link>
        <p className="text-sm font-bold text-amber-200">{product.category} · {product.type}</p>
        <p className="mt-2 flex-1 text-sm text-neutral-400">{product.specs}</p>
        <div className="mt-4 flex items-center justify-between gap-2">
          <span className="display text-lg font-bold sm:text-xl">{money(product.price)}</span>
          <Link to={`/product/${product.id}`} className="rounded-full border border-neutral-700 px-5 py-2 text-sm font-bold transition hover:border-amber-200 hover:text-amber-200">
            جزئیات
          </Link>
        </div>
      </div>
    </article>
  );
}
