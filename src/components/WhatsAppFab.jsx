import site from "../data/site.json";
import { whatsapp } from "../lib/format";

export default function WhatsAppFab() {
  return (
    <a
      href={whatsapp("سلام، برای پرسش درباره محصولات 313-SHARIFI پیام می‌دهم.", site.contact.whatsapp)}
      target="_blank"
      rel="noreferrer"
      aria-label="تماس از طریق واتساپ"
      className="fixed bottom-5 left-5 z-30 grid h-12 w-12 place-items-center rounded-full border border-amber-200 bg-neutral-950 text-amber-200 shadow-xl transition hover:bg-amber-200 hover:text-neutral-950 active:scale-95"
    >
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6">
        <path d="M12.04 2a10 10 0 0 0-8.59 15.02L2 22l5.12-1.4A10 10 0 1 0 12.04 2Zm0 18.18a8.15 8.15 0 0 1-4.15-1.14l-.3-.18-3.03.83.81-2.95-.2-.31a8.17 8.17 0 1 1 6.87 3.75Zm4.48-6.11c-.25-.13-1.46-.72-1.69-.8-.23-.08-.4-.13-.57.13-.17.25-.65.8-.8.96-.15.17-.3.19-.55.06-.25-.13-1.06-.39-2.02-1.25-.75-.67-1.25-1.5-1.4-1.75-.15-.25-.02-.38.11-.51.12-.11.25-.3.38-.45.13-.15.17-.25.25-.42.08-.17.04-.32-.02-.45-.06-.13-.57-1.38-.78-1.89-.2-.5-.41-.43-.57-.44l-.48-.01c-.17 0-.45.06-.68.32-.23.25-.88.86-.88 2.1s.9 2.43 1.03 2.6c.13.17 1.77 2.7 4.29 3.79.6.26 1.07.41 1.44.53.6.19 1.15.16 1.58.1.48-.07 1.46-.6 1.67-1.18.21-.58.21-1.08.15-1.18-.06-.1-.23-.16-.48-.29Z" />
      </svg>
    </a>
  );
}
