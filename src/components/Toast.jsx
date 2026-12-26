import { useShop } from "../context/shop";

export default function Toast() {
  const { toast } = useShop();
  return (
    <div role="status" className={`fixed bottom-5 left-1/2 z-50 -translate-x-1/2 whitespace-nowrap rounded-full bg-white px-6 py-3 text-sm font-bold text-neutral-950 shadow-xl transition duration-300 ${toast ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"}`}>
      {toast}
    </div>
  );
}
