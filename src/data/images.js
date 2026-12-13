const BASE = import.meta.env.BASE_URL || "/";

const localPhoto = (id, large = false) =>
  `${BASE}images/${id}${large ? "-large" : ""}.webp`;

const fallbackSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#16161a"/><stop offset="1" stop-color="#0c0c0e"/></linearGradient></defs><rect width="1200" height="800" fill="url(#g)"/><text x="600" y="410" fill="#b68a61" font-family="sans-serif" font-size="46" text-anchor="middle">Ariana Motors</text></svg>`;

const FALLBACK_SRC = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(fallbackSvg)}`;

const GALLERY = [
  "1503376780353-7e6692767b70",
  "1492144534655-ae79c964c9d7",
  "1494976388531-d1058494cdd8",
  "1552519507-da3b142c6e3d",
  "1555215695-3004980ad54e",
  "1544636331-e26879cd4d9b",
  "1549317661-bd32c8ce0db2",
  "1533473359331-0135ef1b58bf",
];

export { localPhoto, FALLBACK_SRC, GALLERY };
