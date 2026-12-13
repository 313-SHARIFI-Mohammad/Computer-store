import { Link } from "react-router-dom";
import SmartImage from "./SmartImage";
import { eyebrow } from "../data/ui";

export default function PageHeader({ label, title, subtitle, image }) {
  return (
    <section className="relative overflow-hidden bg-ink text-white">
      <SmartImage
        id={image}
        alt={title}
        eager
        large
        className="absolute inset-0 h-full w-full object-cover opacity-60"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/40" />

      <div className="relative mx-auto max-w-7xl px-5 pb-20 pt-36 md:pb-28 md:pt-44">
        <nav className="mb-6 flex items-center gap-2 text-sm text-white/60">
          <Link to="/" className="transition hover:text-gold">
            خانه
          </Link>
          <span className="text-gold">/</span>
          <span>{label}</span>
        </nav>
        <span className={eyebrow}>
          <span className="h-px w-8 bg-gold" />
          {label}
        </span>
        <h1 className="mt-4 font-display text-4xl font-black leading-[1.15] sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-5 max-w-xl text-lg leading-8 text-white/70">{subtitle}</p>
        )}
      </div>
    </section>
  );
}
