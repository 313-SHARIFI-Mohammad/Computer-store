import { useState } from "react";

export default function Laptop({ model, wallpaper }) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const move = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    setTilt({
      x: ((e.clientX - r.left) / r.width - 0.5) * 16,
      y: ((e.clientY - r.top) / r.height - 0.5) * -10,
    });
  };
  return (
    <div onMouseMove={move} onMouseLeave={() => setTilt({ x: 0, y: 0 })} className="mx-auto mt-16 max-w-4xl" style={{ perspective: 1400 }}>
      <div className="float">
        <div className="transition-transform duration-300" style={{ transform: `rotateX(${tilt.y}deg) rotateY(${tilt.x}deg)` }}>
          <div className="mx-auto rounded-t-2xl border border-neutral-600 bg-neutral-950 p-2 sm:p-3" style={{ width: "82%" }}>
            <div key={model.id} className="rise flex flex-col items-center justify-center rounded-md" style={{ aspectRatio: "16 / 10", background: wallpaper }}>
              <p className="display text-2xl font-light text-white sm:text-5xl">{model.name}</p>
              <p className="mt-2 text-xs text-stone-200 sm:text-base">{model.type} Series</p>
            </div>
          </div>
          <div className="h-3 sm:h-5" style={{ borderRadius: "2px 2px 40% 40% / 2px 2px 100% 100%", background: "linear-gradient(#f5f5f4, #a8a29e 40%, #292524)" }}>
            <div className="mx-auto h-1.5 w-1/6 rounded-b-lg bg-stone-500" />
          </div>
        </div>
      </div>
      <div className="glow mx-auto mt-10 h-8 w-2/3 rounded-full bg-amber-200 blur-2xl" />
    </div>
  );
}
