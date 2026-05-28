// Deterministic PRNG so the server and client render identical stars
// (no hydration mismatch). Computed once at module load.
function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const rand = mulberry32(20260528);

const STARS = Array.from({ length: 80 }, () => ({
  top: rand() * 100,
  left: rand() * 100,
  size: rand() * 1.6 + 0.8,
  delay: rand() * 4,
  duration: rand() * 3 + 2,
}));

export function SpaceBackground() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* Nebula glows */}
      <div
        className="aurora-blob absolute -left-24 -top-32 h-[28rem] w-[28rem] rounded-full opacity-50 blur-3xl"
        style={{ background: "radial-gradient(circle, rgba(99,102,241,0.40), transparent 70%)" }}
      />
      <div
        className="aurora-blob absolute -right-24 top-1/3 h-[32rem] w-[32rem] rounded-full opacity-40 blur-3xl"
        style={{
          background: "radial-gradient(circle, rgba(168,85,247,0.35), transparent 70%)",
          animationDelay: "-7s",
        }}
      />
      <div
        className="aurora-blob absolute bottom-0 left-1/3 h-[26rem] w-[26rem] rounded-full opacity-30 blur-3xl"
        style={{
          background: "radial-gradient(circle, rgba(236,72,153,0.25), transparent 70%)",
          animationDelay: "-14s",
        }}
      />

      {/* Starfield */}
      <div className="absolute inset-0 opacity-40 dark:opacity-100">
        {STARS.map((s, i) => (
          <span
            key={i}
            className="star absolute rounded-full bg-foreground"
            style={{
              top: `${s.top}%`,
              left: `${s.left}%`,
              width: `${s.size}px`,
              height: `${s.size}px`,
              animationDelay: `${s.delay}s`,
              animationDuration: `${s.duration}s`,
            }}
          />
        ))}
      </div>
    </div>
  );
}
