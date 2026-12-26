const METEORS = [
  { top: "6%", left: "92%", width: 190, delay: "0s", duration: "9s" },
  { top: "18%", left: "108%", width: 130, delay: "2.8s", duration: "11s" },
  { top: "4%", left: "64%", width: 110, delay: "5.5s", duration: "13s" },
  { top: "38%", left: "104%", width: 160, delay: "7.6s", duration: "10s" },
  { top: "12%", left: "48%", width: 95, delay: "10.2s", duration: "12s" },
  { top: "28%", left: "82%", width: 140, delay: "13s", duration: "11s" },
];

export default function MeteorBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="sky-glow" />
      {METEORS.map((m, i) => (
        <span
          key={i}
          className="meteor"
          style={{
            top: m.top,
            left: m.left,
            width: `${m.width}px`,
            animationDelay: m.delay,
            animationDuration: m.duration,
          }}
        />
      ))}
    </div>
  );
}
