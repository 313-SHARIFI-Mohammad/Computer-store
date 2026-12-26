import { Link } from "react-router-dom";
import site from "../data/site.json";

export default function Brand({ onClick }) {
  return (
    <Link to="/" onClick={onClick} className="display flex items-center gap-2 text-xl font-bold">
      <svg viewBox="0 0 64 64" aria-hidden="true" className="h-9 w-9 shrink-0">
        <defs>
          <linearGradient id="brandBg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#26221d" />
            <stop offset="1" stopColor="#0a0a0a" />
          </linearGradient>
          <linearGradient id="brandGold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#fef3c7" />
            <stop offset="1" stopColor="#d6a15c" />
          </linearGradient>
        </defs>
        <rect width="64" height="64" rx="16" fill="url(#brandBg)" stroke="#fde68a" strokeOpacity=".35" strokeWidth="2" />
        <path d="M54 8 30 32" stroke="url(#brandGold)" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M60 16 42 34" stroke="#ffffff" strokeOpacity=".45" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="54" cy="8" r="3" fill="#ffffff" />
        <text x="32" y="52" textAnchor="middle" fontFamily="Arial,Helvetica,sans-serif" fontSize="22" fontWeight="900" letterSpacing="-1" fill="url(#brandGold)">313</text>
      </svg>
      {site.name}
    </Link>
  );
}
