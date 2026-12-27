import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from '@ceylon/icons';
import Photo from './Photo';
export function SectionHeader({ label, title, link }) {
  return (
    <div className="section-head">
      <div>
        <div className="kicker">{label}</div>
        <h2>{title}</h2>
      </div>
      {link && (
        <Link className="text-link" to={link[1]}>
          {link[0]} <ArrowRight />
        </Link>
      )}
    </div>
  );
}
export function PlaceCard({ place }) {
  return (
    <Link className="place" to={'/destinations/' + place.slug}>
      <Photo name={place.image} />
      <div>
        <span>{place.region}</span>
        <h3>{place.name}</h3>
      </div>
      <ArrowUpRight />
    </Link>
  );
}
export function Filters({ label, options, value, onChange }) {
  return (
    <div className="filters" role="group" aria-label={label}>
      {options.map((item) => (
        <button key={item} aria-pressed={value === item} onClick={() => onChange(item)}>
          {item}
        </button>
      ))}
    </div>
  );
}
export function Callout() {
  return (
    <section className="callout">
      <Photo name="mountains" sizes="100vw" decorative />
      <div className="wrap">
        <h2>Where would you like to go?</h2>
        <Link className="btn gold" to="/customize-tour">
          Design my trip <ArrowUpRight />
        </Link>
      </div>
    </section>
  );
}
export function FeatureCard({ item }) {
  return (
    <Link className="tour" to={item.url || '/blog/' + item.slug}>
      <Photo name={item.image} />
      <h3>
        {item.name}
        <ArrowUpRight />
      </h3>
      <p>{item.description}</p>
    </Link>
  );
}
