const colors = ['#ff5353', '#ffd36b', '#56df9a', '#65baff', '#ff86b7'];

// Fixed values keep the prerendered markup identical during hydration.
const flakes = Array.from({ length: 48 }, (_, i) => ({
  left: (i * 37.71) % 100,
  size: 3 + ((i * 13) % 65) / 10,
  duration: 9 + ((i * 17) % 110) / 10,
  delay: -((i * 23) % 190) / 10,
  drift: ((i * 29) % 100) - 50,
}));

export function Snowfall() {
  return (
    <div className="christmas-snow" aria-hidden="true">
      {flakes.map((flake, i) => (
        <i key={i} style={{
          '--left': `${flake.left}%`,
          '--size': `${flake.size}px`,
          '--duration': `${flake.duration}s`,
          '--delay': `${flake.delay}s`,
          '--drift': `${flake.drift}px`,
        }} />
      ))}
    </div>
  );
}

export function ChristmasLights() {
  return (
    <div className="christmas-lights" aria-hidden="true">
      <svg className="christmas-wire" viewBox="0 0 1200 24" preserveAspectRatio="none">
        <path d="M0 3 Q100 25 200 3 T400 3 T600 3 T800 3 T1000 3 T1200 3" />
      </svg>
      {Array.from({ length: 40 }, (_, i) => {
        const phase = ((i + 0.5) / 40) * 6 * Math.PI;
        return (
          <i key={i} style={{
            '--position': `${(i + 0.5) * 2.5}%`,
            '--drop': `${4 + 10 * Math.abs(Math.sin(phase))}px`,
            '--bulb': colors[i % colors.length],
            '--twinkle-delay': `${-(i % 5) * 0.4}s`,
          }} />
        );
      })}
    </div>
  );
}
