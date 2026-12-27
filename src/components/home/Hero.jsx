import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, Compass, MapPin, Pause, Play } from '@ceylon/icons';
import Photo from '../ui/Photo';

const slides = [
  [
    'sigiriya',
    'Sigiriya',
    'Sigiriya Rock Fortress',
    'Tailor-made private tours',
    'From ancient kingdoms to palm-fringed shores, explore the island at your own pace.',
  ],
  [
    'ella',
    'Ella',
    'Nine Arch Bridge, Ella',
    'Into the highlands',
    'Follow the blue train through tea gardens to the stone arches hidden in the hills.',
  ],
  [
    'mirissa',
    'Mirissa',
    'Coconut Tree Hill, Mirissa',
    'The southern coast',
    'Spend a slow morning beside the bay, then walk beneath the palms at sunset.',
  ],
  [
    'yala',
    'Yala',
    'Yala National Park',
    'Wildlife & safari',
    'Look for a leopard in the shade and watch for elephants along the water’s edge.',
  ],
  [
    'galle',
    'Galle',
    'Galle Fort Lighthouse',
    'The old fort',
    'Wander through shaded lanes and follow the old fort walls towards the ocean.',
  ],
];
const wrap = (i) => (i + slides.length) % slides.length;
function Rise({ text }) {
  return (
    <span aria-hidden="true" className="rise">
      {[...text].map((char, i) => (
        <span key={i} style={{ '--letter': i }}>
          {char === ' ' ? '\u00a0' : char}
        </span>
      ))}
    </span>
  );
}

export default function Hero() {
  const [frame, setFrame] = useState({ active: 0, pending: null, previous: null, reverse: false });
  const [paused, setPaused] = useState(false);
  const [away, setAway] = useState(false);
  const hero = useRef(null);
  const touch = useRef(null);
  const { active: index, pending, previous, reverse } = frame;
  const [scene, name, place, kicker, description] = slides[index];
  const title = index === 0 ? 'Discover' : name + ',';
  useEffect(() => {
    const node = hero.current;
    let visible = true;
    const update = () => setAway(document.hidden || !visible);
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    observer.observe(node);
    document.addEventListener('visibilitychange', update);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', update);
    };
  }, []);
  function select(next, back = false, manual = true) {
    if (manual) setPaused(true);
    setFrame((f) =>
      next === f.previous
        ? { active: next, previous: f.active, pending: null, reverse: back }
        : { ...f, pending: next === f.active ? null : next, reverse: back },
    );
  }
  // Keep the displayed scene until its successor has actually loaded.
  function reveal(i) {
    setFrame((f) =>
      f.pending !== i ? f : { active: i, previous: f.active, pending: null, reverse: f.reverse },
    );
  }
  function move(delta) {
    select(wrap((pending ?? index) + delta), delta < 0);
  }
  function swipe(e) {
    if (!touch.current) return;
    const [x, y] = touch.current;
    touch.current = null;
    const { clientX, clientY } = e.changedTouches[0];
    if (Math.abs(clientX - x) > 55 && Math.abs(clientY - y) < 45) move(clientX < x ? 1 : -1);
  }
  return (
    <section
      ref={hero}
      className={'hero' + (paused || away ? ' stopped' : '') + (reverse ? ' reverse' : '')}
      aria-label="Sri Lanka highlights"
      aria-roledescription="carousel"
      onTouchStart={(e) => {
        touch.current = e.touches.length === 1 ? [e.touches[0].clientX, e.touches[0].clientY] : null;
      }}
      onTouchEnd={swipe}
      onFocusCapture={(e) => {
        if (!e.target.closest('.playback')) setPaused(true);
      }}
    >
      <div className="airscape">
        {[previous, index, pending]
          .filter((i) => i !== null)
          .map((i) => {
            const key = slides[i][0];
            const phase =
              i === previous
                ? 'departing'
                : i === pending
                  ? 'waiting'
                  : previous === null
                    ? 'initial'
                    : 'entering';
            return (
              <Photo
                key={key}
                name={key}
                className={'scenery scene-' + key + ' ' + phase}
                priority
                sizes="(max-width: 700px) 125vw, 116vw"
                decorative={i !== index}
                onLoad={() => reveal(i)}
                onError={() => {
                  if (i === pending) {
                    setPaused(true);
                    setFrame((f) => ({ ...f, pending: null }));
                  }
                }}
              />
            );
          })}
      </div>
      <div className="wide hero-inner">
        <div className="pitch">
          <div key={scene} className="scene-copy">
            <div className="kicker">{kicker}</div>
            <h1 aria-label={title + ' Sri Lanka'}>
              <Rise text={title} />{' '}
              <em>
                <Rise text="Sri Lanka" />
              </em>
            </h1>
            <p>{description}</p>
          </div>
          <div className="actions">
            <Link className="btn gold" to="/packages">
              Explore tours <ArrowRight />
            </Link>
            <Link className="dest-link" to="/destinations">
              <Compass size={22} /> Destinations
            </Link>
          </div>
        </div>
        <div className="scene-bar">
          <div className="controls">
            <button
              className="circle playback"
              aria-label={paused ? 'Play slideshow' : 'Pause slideshow'}
              onClick={() => setPaused((v) => !v)}
            >
              {paused ? <Play /> : <Pause />}
            </button>
            <button className="circle" aria-label="Previous scene" onClick={() => move(-1)}>
              <ArrowLeft />
            </button>
            <button className="circle" aria-label="Next scene" onClick={() => move(1)}>
              <ArrowRight />
            </button>
            <span className="counter" aria-hidden="true">
              <span key={scene}>0{index + 1}</span>
              <i>
                <b style={{ width: (index + 1) * 20 + '%' }} />
              </i>
              05
            </span>
          </div>
          <div className="thumbs">
            {slides.map(([slug, label], i) => (
              <button
                key={slug}
                aria-label={'Show ' + label}
                aria-pressed={i === index}
                onClick={() => select(i, i < index)}
              >
                <picture>
                  <source type="image/avif" srcSet={'/images/' + slug + '-thumb.avif'} />
                  <img
                    src={'/images/' + slug + '-thumb.webp'}
                    width="120"
                    height="84"
                    alt=""
                    fetchPriority="low"
                  />
                </picture>
                <span>{label}</span>
                {index === i && pending === null && (
                  <i
                    className="scene-clock"
                    aria-hidden="true"
                    onAnimationEnd={(e) => {
                      if (e.animationName === 'scene-time' && !paused && !away)
                        select(wrap(i + 1), false, false);
                    }}
                  />
                )}
              </button>
            ))}
          </div>
        </div>
        <div className="scene-label" aria-live={paused ? 'polite' : 'off'}>
          <Link to={'/destinations/' + scene}>
            <MapPin size={17} />
            <span key={scene}>{place}</span>
            <ArrowUpRight size={15} />
          </Link>
        </div>
      </div>
    </section>
  );
}
