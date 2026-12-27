import { useLocation, Link } from 'react-router-dom';
import { useState, useRef, useSyncExternalStore } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Plus,
  ChevronRight,
  Compass,
  House,
  MapPin,
  Search,
  Route,
} from '@ceylon/icons';
import Photo from '../components/ui/Photo';
import MapCanvas from '../components/map/MapCanvas';
import { mapLocations, categories } from '../data/mapLocations';
import { packages } from '../data/packages';
import styles from '../styles/travel-map.css?inline';

const regions = [...new Set(mapLocations.map((place) => place.region))].sort();
const subscribe = () => () => {};

function MapHeader() {
  return (
    <section className="atlas-hero">
      <Photo name="sigiriya" priority sizes="100vw" decorative />
      <div className="atlas-width">
        <nav className="crumb" aria-label="Breadcrumb">
          <Link to="/">
            <House size={13} /> Home
          </Link>
          <ChevronRight />
          <span aria-current="page">Map</span>
        </nav>
        <div className="island-ribbon">
          <Compass size={14} />
          Island explorer
        </div>
        <h1>
          Interactive Map of{' '}
          <span>
            Sri Lanka
            <svg viewBox="0 0 180 10" aria-hidden="true" preserveAspectRatio="none">
              <path d="M2 8 Q39 -1 96 4 T178 3" />
            </svg>
          </span>
        </h1>
        <p>
          Choose a pin to explore the coast, hills and ancient cities. See local highlights and find private
          tours that include each stop.
        </p>
      </div>
      <svg aria-hidden="true" viewBox="0 0 1440 45" preserveAspectRatio="none" className="atlas-wave">
        <path d="M0 35 C190 60 330 6 595 25 S983 15 1130 10 Q1290 4 1440 43 V45 H0Z" />
      </svg>
    </section>
  );
}

function Preview({ place, fly }) {
  const related = packages.filter((tour) => tour.destinations.some((d) => d.slug === place.slug)).slice(0, 3);
  return (
    <article className="atlas-card" key={place.slug}>
      <div className="atlas-cover">
        <Photo name={place.image} sizes="(max-width: 820px) 92vw, 390px" />
        <div className="atlas-tags">
          <span>{place.ribbon}</span>
          <span style={{ background: place.color }}>{place.categoryName}</span>
        </div>
        <small>{place.region}</small>
        <h2>{place.name}</h2>
      </div>
      <div className="atlas-details">
        <p>{place.description}</p>
        <h3>Highlights & experiences</h3>
        <ul>
          {place.highlights.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <Link className="atlas-guide" to={'/destinations/' + place.slug}>
          View {place.shortName} guide <ArrowRight size={15} />
        </Link>
        <Link className="atlas-enquire" to={'/customize-tour?destination=' + place.slug}>
          <Route size={15} />
          Enquire about {place.shortName}
        </Link>
        <div className="atlas-gps">
          <button onClick={() => fly(place)}>
            <MapPin size={13} />
            Show on map
          </button>
          <a
            href={
              'https://www.google.com/maps/search/?api=1&query=' +
              encodeURIComponent(place.name + ', Sri Lanka')
            }
            target="_blank"
            rel="noopener noreferrer"
          >
            Google Maps <ArrowUpRight size={14} />
            <span className="sr-only"> opens in a new tab</span>
          </a>
        </div>
        {!!related.length && (
          <details>
            <summary>
              Private tours visiting {place.shortName}
              <Plus size={15} />
            </summary>
            {related.map((tour) => (
              <Link key={tour.slug} to={'/packages/' + tour.slug}>
                {tour.name} <ArrowUpRight size={14} />
              </Link>
            ))}
          </details>
        )}
      </div>
    </article>
  );
}

export default function TravelMap() {
  const { state } = useLocation();
  // The static page starts on Sigiriya. Restore the illustrated map's selection after hydration.
  const initial = useSyncExternalStore(
    subscribe,
    () => state?.destination,
    () => null,
  );
  const [picked, setPicked] = useState(null);
  const [search, setSearch] = useState('');
  const [region, setRegion] = useState('');
  const [category, setCategory] = useState('');
  const panel = useRef(null);
  const controller = useRef(null);
  const query = search.trim().toLowerCase();
  const visible = mapLocations.filter(
    (place) =>
      (!region || place.region === region) &&
      (!category || category === place.category) &&
      place.keywords.includes(query),
  );
  const active = visible.find((place) => place.slug === (picked ?? initial)) || visible[0];

  function pick(place, fromList = false) {
    setPicked(place.slug);
    panel.current.scrollTop = 0;
    if (fromList) fly(place);
    else if (matchMedia('(max-width: 840px)').matches) panel.current.scrollIntoView({ block: 'start' });
  }
  function fly(place) {
    controller.current?.fly(place);
    if (matchMedia('(max-width: 840px)').matches)
      document.getElementById('island-map').scrollIntoView({ block: 'start' });
  }
  function reset() {
    setSearch('');
    setRegion('');
    setCategory('');
    setPicked(mapLocations[0].slug);
    panel.current.scrollTop = 0;
  }

  return (
    <div className="atlas">
      <style>{styles}</style>
      <MapHeader />
      <div className="atlas-width atlas-layout">
        <MapCanvas visible={visible} active={active} onPick={pick} onReset={reset} controller={controller} />
        <aside className="atlas-panel" aria-label="Explore destinations" ref={panel}>
          <div
            className="atlas-filters"
            onChange={() => {
              panel.current.scrollTop = 0;
            }}
          >
            <label>
              <Search size={16} />
              <input
                type="search"
                placeholder="Search Sigiriya, Galle, wildlife…"
                aria-label="Search map destinations"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </label>
            <select aria-label="Filter by region" value={region} onChange={(e) => setRegion(e.target.value)}>
              <option value="">All Regions</option>
              {regions.map((name) => (
                <option key={name}>{name}</option>
              ))}
            </select>
            <select
              aria-label="Filter by category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="">All Categories</option>
              {Object.entries(categories).map(([key, [label]]) => (
                <option key={key} value={key}>
                  {label}
                </option>
              ))}
            </select>
          </div>
          <span role="status" className="sr-only">
            {visible.length} destinations. {active?.name}
          </span>
          {active ? (
            <Preview place={active} fly={fly} />
          ) : (
            <div className="atlas-empty">
              <p>No matching destinations.</p>
              <button onClick={reset}>Clear filters</button>
            </div>
          )}
          <div className="atlas-list">
            <h2>Destinations ({visible.length})</h2>
            {visible.map((place) => (
              <button key={place.slug} aria-pressed={active === place} onClick={() => pick(place, true)}>
                <img
                  width="42"
                  height="42"
                  loading="lazy"
                  src={'/images/' + place.image + '-thumb.webp'}
                  alt=""
                />
                <span>
                  {place.shortName}
                  <small>{place.region}</small>
                </span>
                <MapPin color={place.color} size={18} />
              </button>
            ))}
          </div>
        </aside>
      </div>
    </div>
  );
}
