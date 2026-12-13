const SHOP = "آریانا موترز";
const PHONE = "93700000000";
const PHONE_DISPLAY = "+۹۳ ۷۰ ۰۰۰ ۰۰۰۰";
const ADDRESS = "کابل، وزیر اکبر خان، سرک ۱۰";
const EMAIL = "info@arianamotors.af";
const HOURS = "شنبه تا پنجشنبه، ۹:۰۰ صبح تا ۶:۰۰ عصر";
const TAGLINE = "نمایشگاه موترهای لوکس در کابل";

const whatsapp = (text) =>
  `https://wa.me/${PHONE}?text=${encodeURIComponent(text)}`;

const NAV = [
  { label: "خانه", to: "/" },
  { label: "درباره ما", to: "/about" },
  { label: "موترها", to: "/collection" },
  { label: "گالری", to: "/gallery" },
  { label: "تماس", to: "/contact" },
];

export {
  SHOP,
  PHONE,
  PHONE_DISPLAY,
  ADDRESS,
  EMAIL,
  HOURS,
  TAGLINE,
  NAV,
  whatsapp,
};
