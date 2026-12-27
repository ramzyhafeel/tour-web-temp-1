import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Compass, Pause, Play, MapPin } from '@ceylon/icons';
import { getDestination } from '../../data/destinations';
import Photo from '../ui/Photo';
import useInView from './useInView';

const themes = [
  [
    'sigiriya',
    'Heritage',
    'Walk through royal gardens to the steps of Lion Rock.',
    'The rock fortress',
    '#f5824f',
  ],
  [
    'yala',
    'Wildlife',
    'Follow a leopard’s tracks along a dusty forest road.',
    'On safari in Yala',
    '#63a27a',
  ],
  [
    'mirissa',
    'Beaches',
    'Watch the last light fall across a palm-lined bay.',
    'The southern coast',
    '#2eb5b7',
  ],
  [
    'ella',
    'Highlands',
    'Catch the train through hills striped with tea bushes.',
    'Above the clouds',
    '#8094c6',
  ],
  [
    'kandy',
    'Culture',
    'Explore the lakeside temple as the evening drums begin.',
    'The heart of Kandy',
    '#da9544',
  ],
].map(([slug, label, detail, title, color]) => ({ ...getDestination(slug), label, detail, title, color }));

function CompassSeal() {
  return (
    <span className="island-seal" aria-hidden="true">
      <svg viewBox="0 0 100 100">
        <defs>
          <path id="seal-ring" d="M50,50 m-37,0 a37,37 0 1,1 74,0 a37,37 0 1,1 -74,0" />
        </defs>
        <text>
          <textPath href="#seal-ring" textLength="229">
            CEYLON HOLIDAYS · SRI LANKA ·{' '}
          </textPath>
        </text>
      </svg>
      <Compass size={30} />
    </span>
  );
}

export default function IslandExplorer() {
  const [section, visible] = useInView();
  const [selected, setSelected] = useState(0);
  const [paused, setPaused] = useState(false);
  const start = useRef(null);
  const place = themes[selected];
  function pick(i) {
    setSelected((i + themes.length) % themes.length);
    setPaused(true);
  }
  function swipe(e) {
    if (!start.current) return;
    const dx = e.changedTouches[0].clientX - start.current.clientX;
    const dy = e.changedTouches[0].clientY - start.current.clientY;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) pick(selected + (dx < 0 ? 1 : -1));
    start.current = null;
  }
  return (
    <section
      className="island-explorer"
      ref={section}
      id="explore-island"
      aria-labelledby="island-title"
      data-running={visible && !paused}
      style={{ '--accent': place.color }}
    >
      <div className="island-container">
        <div className="island-copy">
          <div className="island-ribbon">
            <Compass size={15} /> Island guide
          </div>
          <h2 id="island-title">
            Discover{' '}
            <span>
              five ways
              <svg aria-hidden="true" viewBox="0 0 220 14" preserveAspectRatio="none">
                <path d="M3 10 Q50 1 112 7 T217 5" />
              </svg>
            </span>{' '}
            to see Sri Lanka
          </h2>
          <p>
            Climb a fortress at first light or linger by the sea. Pick a starting point and we’ll build your
            Sri Lanka holiday around it.
          </p>
          <div className="theme-list" role="group" aria-label="Choose a side of Sri Lanka">
            {themes.map(({ slug, label, detail }, i) => (
              <button
                key={slug}
                aria-pressed={selected === i}
                onClick={() => pick(i)}
                onFocus={() => setPaused(true)}
              >
                <span className="theme-id" aria-hidden="true">
                  0{i + 1}
                </span>
                <span>
                  <strong>{label}</strong>
                  <span className="theme-description">
                    <span>{detail}</span>
                  </span>
                </span>
                <ArrowUpRight size={19} />
                {selected === i && (
                  <i
                    aria-hidden="true"
                    onAnimationEnd={() => {
                      if (!paused && visible) setSelected((i + 1) % themes.length);
                    }}
                  />
                )}
              </button>
            ))}
          </div>
        </div>
        <div className="island-stack">
          <div
            className="island-deck"
            onTouchStart={(e) => {
              start.current = e.touches.length === 1 ? e.touches[0] : null;
            }}
            onTouchEnd={swipe}
          >
            {[2, 1, 0].map((depth) => {
              const card = themes[(selected + depth) % themes.length];
              return (
                <Photo
                  key={card.slug}
                  name={card.image}
                  decorative
                  className={'island-shot card-' + depth}
                  sizes="(max-width: 600px) 85vw, (max-width: 1100px) 42vw, 490px"
                />
              );
            })}
            <Link
              className="island-caption"
              to={'/destinations/' + place.slug}
              onFocus={() => setPaused(true)}
            >
              <span key={place.slug}>
                <small>
                  <MapPin size={15} />
                  {place.name} · {place.region}
                </small>
                <strong>{place.title}</strong>
              </span>
              <ArrowUpRight size={26} />
            </Link>
            <CompassSeal />
            <span className="island-ribbon welcome-tag">Ayubowan!</span>
          </div>
          <div className="deck-controls">
            <button
              aria-label={paused ? 'Play island guide' : 'Pause island guide'}
              className="motion-switch"
              onClick={() => setPaused((v) => !v)}
            >
              {paused ? <Play /> : <Pause />}
            </button>
            <span aria-live={paused ? 'polite' : 'off'}>
              0{selected + 1} / 0{themes.length}
            </span>
            <button className="next-theme" onClick={() => pick(selected + 1)}>
              Next place <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
