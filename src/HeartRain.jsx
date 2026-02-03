export default function HeartRain({ count = 24 }) {
  const hearts = Array.from({ length: count }).map((_, i) => {
    const left = Math.random() * 100;
    const delay = -Math.random() * 10; // start at different times
    const duration = 6 + Math.random() * 6;
    const scale = (0.6 + Math.random() * 0.9).toFixed(2);
    return (
      <span
        key={i}
        className="heart"
        style={{
          left: `${left}%`,
          // CSS variables for per-heart controls
          ["--delay"]: `${delay}s`,
          ["--dur"]: `${duration}s`,
          ["--s"]: scale,
        }}
      />
    );
  });

  return <div className="heart-rain" aria-hidden="true">{hearts}</div>;
}