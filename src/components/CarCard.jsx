import SmartImage from "./SmartImage";

export default function CarCard({ car, onSelect }) {
  return (
    <button
      type="button"
      onClick={() => onSelect(car)}
      className="group w-full overflow-hidden rounded-[1.75rem] border border-ink/5 bg-white text-start shadow-sm transition duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-ink/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
    >
      <div className="relative h-56 overflow-hidden">
        <SmartImage
          id={car.image}
          alt={car.name}
          className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
        />
        <span className="absolute right-4 top-4 rounded-full bg-ink/70 px-3 py-1 text-xs font-semibold text-white backdrop-blur">
          {car.type}
        </span>
        <span className="absolute bottom-4 left-4 rounded-full bg-gold px-3 py-1 text-xs font-bold text-ink">
          {car.year}
        </span>
      </div>

      <div className="p-6">
        <h3 className="font-display text-xl font-black text-ink">{car.name}</h3>
        <p className="mt-1 text-sm text-ink/50">
          {car.km} · {car.gear}
        </p>

        <div className="mt-5 flex items-center justify-between border-t border-ink/5 pt-4">
          <span className="font-display text-lg font-black text-gold-dark">{car.price}</span>
          <span className="flex items-center gap-1.5 text-sm font-semibold text-ink transition group-hover:text-gold-dark">
            جزئیات
            <span aria-hidden="true">←</span>
          </span>
        </div>
      </div>
    </button>
  );
}
