const FA = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];

export const toFa = (value) =>
  String(value).replace(/\d/g, (d) => FA[Number(d)]);

export const img = (id, width = 360) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${width}&q=55`;

export const FALLBACK =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"><rect width="400" height="300" fill="#e7e5e4"/><rect x="100" y="80" width="200" height="120" rx="8" fill="#fde68a"/><rect x="70" y="205" width="260" height="12" rx="6" fill="#57534e"/></svg>',
  );

export const onImgError = (e) => {
  e.currentTarget.onerror = null;
  e.currentTarget.src = FALLBACK;
};

export const money = (n) => `AFN ${toFa(n.toLocaleString("en-US"))}`;

export const whatsapp = (text, phone = "93777313313") =>
  `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
