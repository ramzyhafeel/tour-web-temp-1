import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Clock, MapPin } from '@ceylon/icons';
import { packages, getPackage, durationFilters } from '../../data/packages';
import { Filters } from '../ui/Collection';
import Photo from '../ui/Photo';

const highlights = {
  '7-day-sri-lanka': { theme: 'Culture & coast', ribbon: 'Island classic' },
  'cultural-sri-lanka': { theme: 'Culture & heritage', ribbon: 'Sacred sites', image: 'kandy' },
  '5-day-sri-lanka': { theme: 'Hill country', ribbon: 'Scenic rail' },
  'wild-sri-lanka': { theme: 'Wildlife & nature', ribbon: 'On safari' },
};
const featured = Object.keys(highlights).map(getPackage);
const lengths = ['Featured', ...durationFilters.map((days) => days + ' days')];

function TripTile({ tour, lead }) {
  const highlight = highlights[tour.slug];
  return (
    <article className="trip-tile">
      <Photo
        name={highlight?.image || tour.image}
        sizes="(max-width: 740px) 94vw, (max-width: 1100px) 50vw, 630px"
      />
      <div className="trip-duration">
        <Clock size={12} aria-hidden="true" />
        {tour.days} Days / {tour.days - 1} Nights
      </div>
      {highlight && <span className="trip-ribbon">{highlight.ribbon}</span>}
      <div className="trip-theme">{highlight?.theme || 'Private tour'}</div>
      <h3>
        <Link to={'/packages/' + tour.slug}>{tour.name}</Link>
      </h3>
      <div className="trip-route">
        <MapPin size={14} aria-hidden="true" />
        {tour.destinations.map((place) => place.name).join(' · ')}
      </div>
      {lead && <p>{tour.description}</p>}
      <div className="trip-footer">
        <span className="trip-price">
          <small>Private tour</small>Price on request
        </span>
        <Link
          className="trip-enquire"
          to={'/contact?package=' + tour.slug}
          aria-label={'Enquire about ' + tour.name}
        >
          Enquire
        </Link>
        <ArrowUpRight className="trip-arrow" size={36} aria-hidden="true" />
      </div>
    </article>
  );
}

export default function FeaturedTours() {
  const [length, setLength] = useState('Featured');
  const heading = useRef(null);
  const showFeatured = length === 'Featured';
  const tours = showFeatured ? featured : packages.filter((tour) => length === tour.days + ' days');
  function chooseLength(value) {
    if (value === length) return;
    setLength(value);
    heading.current.focus({ preventScroll: true });
    heading.current.scrollIntoView({ block: 'start' });
  }
  const filters = (
    <div className="tour-lengths">
      <span>Tour length</span>
      <Filters label="Tour length" options={lengths} value={length} onChange={chooseLength} />
    </div>
  );
  return (
    <section id="featured-tours" className="featured-tours" aria-labelledby="featured-title">
      <div className="featured-inner">
        <div className="featured-heading">
          <div>
            <h2 id="featured-title" ref={heading} tabIndex={-1}>
              {showFeatured ? 'Featured' : length.split(' ')[0] + '-Day'} <span>Tour Packages</span>
            </h2>
            <p>
              From sunrise at Sigiriya to a slow train through the hills, choose a private route and make it
              your own.
            </p>
          </div>
          <Link className="all-packages" to="/packages">
            View all packages <ArrowRight size={34} aria-hidden="true" />
          </Link>
        </div>
        {!showFeatured && filters}
        <div className={showFeatured ? 'trip-grid signature-grid' : 'trip-grid'} aria-live="polite">
          {tours.map((tour, i) => (
            <TripTile key={tour.slug} tour={tour} lead={showFeatured && i === 0} />
          ))}
        </div>
        {showFeatured && filters}
      </div>
    </section>
  );
}
