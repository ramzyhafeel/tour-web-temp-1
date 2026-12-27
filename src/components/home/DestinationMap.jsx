import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Compass,
  MapPin,
  CalendarDays,
  Map,
  Pause,
  Play,
} from '@ceylon/icons';
import Photo from '../ui/Photo';
import useInView from './useInView';
import { mapStops } from '../../data/mapStops';

const number = (n) => String(n).padStart(2, '0');
const count = mapStops.length;
const first = mapStops.findIndex((place) => place.slug === 'udawalawe');

export default function DestinationMap() {
  const [root, visible] = useInView();
  const [active, setActive] = useState(first);
  const [paused, setPaused] = useState(false);
  const [hover, setHover] = useState(false);
  const [previous, setPrevious] = useState(null);
  const [pending, setPending] = useState(null);
  const strip = useRef(null);
  const touch = useRef(null);
  const place = mapStops[active];
  const playing = visible && !paused && !hover && pending === null;

  function show(i) {
    setPrevious(active);
    setActive(i);
    setPending(null);
  }
  function choose(i, manual = true) {
    if (manual) setPaused(true);
    const next = (i + count) % count;
    if (next === active) setPending(null);
    else if (next === previous) show(next);
    else setPending(next);
  }
  function move(by) {
    choose((pending ?? active) + by);
  }
  function swipe(e) {
    if (!touch.current) return;
    const dx = e.changedTouches[0].clientX - touch.current.clientX;
    const dy = e.changedTouches[0].clientY - touch.current.clientY;
    touch.current = null;
    if (Math.abs(dx) > 55 && Math.abs(dy) < 45) move(dx < 0 ? 1 : -1);
  }
  useEffect(() => {
    const row = strip.current;
    const chip = row.children[active];
    function keepInView() {
      const left = chip.offsetLeft;
      if (left < row.scrollLeft || left + chip.offsetWidth > row.scrollLeft + row.clientWidth) {
        row.scrollTo({ left: left - (row.clientWidth - chip.offsetWidth) / 2, behavior: 'auto' });
      }
    }
    keepInView();
    const resize = new ResizeObserver(keepInView);
    resize.observe(row);
    return () => resize.disconnect();
  }, [active]);

  return (
    <section
      ref={root}
      id="destination-map"
      className="map-tour"
      aria-labelledby="tour-map-title"
      data-playing={playing}
      onFocusCapture={(e) => {
        if (e.target.matches(':focus-visible') && !e.target.closest('.map-play')) setPaused(true);
      }}
    >
      <div className="map-wrap">
        <div className="map-heading">
          <h2 id="tour-map-title">
            Explore <span>Sri Lanka</span>
          </h2>
          <Link to="/destinations">
            All destinations <ArrowUpRight size={18} />
          </Link>
        </div>
        <div
          className="map-panel"
          onMouseEnter={() => {
            if (matchMedia('(hover:hover)').matches) setHover(true);
          }}
          onMouseLeave={() => setHover(false)}
        >
          <div className="map-art" role="group" aria-label="Choose a destination on the illustrated map">
            <picture>
              <source type="image/avif" srcSet="/images/island-map.avif" />
              <img
                src="/images/island-map.webp"
                loading="lazy"
                decoding="async"
                width="896"
                height="1344"
                alt="Illustrated map of Sri Lanka with landmarks from the northern peninsula to the south coast"
              />
            </picture>
            <span className="map-lettering" aria-hidden="true">
              Sri
              <br />
              Lanka
            </span>
            <Link
              className="map-gps"
              to="/map"
              state={{ destination: place.slug }}
              aria-label={'Full GPS map of Sri Lanka with ' + place.name + ' selected'}
            >
              <Compass size={14} /> Full GPS map <ArrowRight size={13} />
            </Link>
            {mapStops.map((stop, i) => (
              <div
                key={stop.slug}
                className="map-pin"
                data-place={stop.slug}
                style={{ left: stop.x + '%', top: stop.y + '%' }}
              >
                <button
                  aria-pressed={active === i}
                  aria-label={'Show ' + stop.name + ' on the map'}
                  onClick={() => choose(i)}
                >
                  <MapPin size={14} aria-hidden="true" />
                </button>
                <span aria-hidden="true">{stop.shortName}</span>
              </div>
            ))}
          </div>
          <div
            className="map-scene"
            data-stop={place.slug}
            onTouchStart={(e) => {
              touch.current = e.touches.length === 1 ? e.touches[0] : null;
            }}
            onTouchEnd={swipe}
          >
            {[previous, active, pending]
              .filter((i) => i !== null)
              .map((i) => (
                <Photo
                  key={i}
                  name={mapStops[i].image}
                  className={
                    'map-landscape ' + (i === active ? 'current' : i === pending ? 'loading' : 'past')
                  }
                  sizes="(max-width: 740px) 95vw, (max-width: 1250px) 58vw, 700px"
                  decorative={i !== active}
                  onLoad={() => {
                    if (pending === i) show(i);
                  }}
                  onError={() => {
                    if (pending === i) {
                      setPending(null);
                      setPaused(true);
                    }
                  }}
                />
              ))}
            <div className="map-tools">
              <span className="map-ribbon" key={place.slug}>
                {place.ribbon}
              </span>
              <span className="map-count" aria-hidden="true">
                <b>{number(active + 1)}</b>/{count}
              </span>
              <button aria-label="Previous destination" onClick={() => move(-1)}>
                <ArrowLeft />
              </button>
              <button aria-label="Next destination" onClick={() => move(1)}>
                <ArrowRight />
              </button>
            </div>
            <div className="map-info" aria-live={paused ? 'polite' : 'off'} aria-atomic="true">
              <div key={place.slug}>
                <div className="map-region">
                  <MapPin size={15} /> {place.region} ·{' '}
                  {place.slug === 'udawalawe' ? 'Wild Asian elephants' : place.category}
                </div>
                <h3 className={place.name.length > 10 ? 'long-name' : ''}>{place.name}</h3>
                <p>{place.description}</p>
                <dl>
                  <div>
                    <dt>
                      <CalendarDays />
                      Best time
                    </dt>
                    <dd>{place.visit}</dd>
                  </div>
                  <div>
                    <dt>
                      <Compass />
                      From Colombo
                    </dt>
                    <dd>{place.km ? '≈ ' + place.km + ' km as the crow flies' : 'City centre'}</dd>
                  </div>
                  <div>
                    <dt>
                      <Map />
                      Known for
                    </dt>
                    <dd>{place.landmark}</dd>
                  </div>
                </dl>
              </div>
            </div>
            <div className="map-links">
              <Link to={'/destinations/' + place.slug}>
                Explore {place.name}
                <ArrowRight size={19} />
              </Link>
              <button
                className="map-play"
                aria-label={paused ? 'Play island tour' : 'Pause island tour'}
                onClick={() => {
                  setPaused((v) => !v);
                  setHover(false);
                }}
              >
                {paused ? <Play /> : <Pause />}
                <span>
                  {paused
                    ? 'Play island tour'
                    : hover
                      ? 'Paused on hover'
                      : 'Island tour playing · hover to pause'}
                </span>
              </button>
            </div>
            <div
              className="map-progress"
              key={place.slug}
              aria-hidden="true"
              onAnimationEnd={() => {
                if (playing) choose(active + 1, false);
              }}
            />
          </div>
        </div>
        <div ref={strip} role="group" aria-label="Island tour destinations" className="map-strip">
          {mapStops.map((stop, i) => (
            <button key={stop.slug} aria-pressed={i === active} onClick={() => choose(i)}>
              <img
                src={'/images/' + stop.image + '-thumb.webp'}
                loading="lazy"
                alt=""
                width="36"
                height="36"
              />
              <span aria-hidden="true">{number(i + 1)}</span>
              {stop.shortName}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
