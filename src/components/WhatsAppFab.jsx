import { whatsapp } from "../data/site";

export default function WhatsAppFab() {
  return (
    <a
      href={whatsapp("سلام، می‌خواهم درباره موترها معلومات بگیرم.")}
      target="_blank"
      rel="noreferrer"
      aria-label="گفتگو در واتساپ"
      className="group fixed bottom-5 left-5 z-40 flex items-center gap-3"
    >
      <span className="grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-xl shadow-black/25 ring-4 ring-white/20 transition duration-300 group-hover:scale-105">
        <svg viewBox="0 0 32 32" fill="currentColor" className="h-7 w-7" aria-hidden="true">
          <path d="M16 3C8.8 3 3 8.8 3 16c0 2.3.6 4.5 1.7 6.4L3 29l6.8-1.8A13 13 0 1 0 16 3Zm0 23.6c-1.9 0-3.7-.5-5.3-1.4l-.4-.2-4 1 1.1-3.9-.3-.4A10.6 10.6 0 1 1 16 26.6Zm5.8-7.9c-.3-.2-1.9-.9-2.2-1-.3-.1-.5-.2-.7.2s-.8 1-.9 1.2c-.2.2-.3.2-.6.1a8.7 8.7 0 0 1-4.3-3.8c-.3-.5.3-.5.9-1.7.1-.2 0-.4 0-.6l-1-2.3c-.2-.5-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.1 1.3 3.3c.2.2 2.3 3.6 5.7 5 2.9 1.1 3.5.9 4.1.9.6-.1 1.9-.8 2.2-1.5.3-.8.3-1.4.2-1.5-.1-.2-.3-.2-.5-.4Z" />
        </svg>
      </span>
      <span className="hidden rounded-full bg-ink px-4 py-2 text-sm font-bold text-cream shadow-lg md:block">
        واتساپ
      </span>
    </a>
  );
}
