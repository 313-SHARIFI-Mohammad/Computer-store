const BRANDS = [
  "پورشه",
  "مرسدس بنز",
  "بی‌ام‌و",
  "لکسوس",
  "تویوتا",
  "آئودی",
  "فورد",
  "جیپ",
];

export default function Marquee() {
  return (
    <div className="overflow-hidden bg-gold py-4 text-ink" aria-hidden="true" dir="ltr">
      <div className="marquee flex w-max">
        {[...BRANDS, ...BRANDS, ...BRANDS, ...BRANDS].map((brand, i) => (
          <span key={i} className="flex items-center whitespace-nowrap">
            <span className="px-6 font-display text-lg font-black">{brand}</span>
            <span className="text-ink/30">◆</span>
          </span>
        ))}
      </div>
    </div>
  );
}
