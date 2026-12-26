import { useNavigate } from "react-router-dom";
import { useShop } from "../context/shop";

export default function SearchBar({ extra = "", onSearch = () => {} }) {
  const { searchInput, setSearchInput, submitSearch } = useShop();
  const navigate = useNavigate();
  const submit = (e) => {
    e.preventDefault();
    submitSearch();
    onSearch();
    navigate("/collection");
  };
  return (
    <form onSubmit={submit} className={`flex items-center gap-2 ${extra}`}>
      <input
        value={searchInput}
        onChange={(e) => setSearchInput(e.target.value)}
        placeholder="جستجوی لپ‌تاپ، کابل، شارژر..."
        aria-label="جستجوی محصولات"
        className="min-w-0 flex-1 rounded-full bg-neutral-900 border border-neutral-700 px-5 py-2.5 text-sm outline-none transition focus:border-amber-200"
      />
      <button type="submit" aria-label="جستجو" className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-neutral-900 border border-neutral-700 transition hover:border-amber-200 hover:text-amber-200">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4">
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" strokeLinecap="round" />
        </svg>
      </button>
    </form>
  );
}
