import { Link } from "react-router-dom";
import site from "../data/site.json";

export default function Brand({ onClick }) {
  return (
    <Link to="/" onClick={onClick} className="display flex items-center gap-2 text-xl font-bold">
      <span className="grid h-9 w-9 place-items-center rounded-xl bg-amber-200 text-[11px] font-black text-neutral-950">313</span>
      {site.name}
    </Link>
  );
}
