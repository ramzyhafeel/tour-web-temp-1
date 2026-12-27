import { useState } from 'react';
import { Search } from '@ceylon/icons';
import { packages, durationFilters } from '../data/packages';
import { Filters, Callout } from '../components/ui/Collection';
import PackageCard from '../components/ui/PackageCard';
import PageHero from '../components/ui/PageHero';
export default function Packages() {
  const [duration, setDuration] = useState('All');
  const [search, setSearch] = useState('');
  const tours = packages.filter(
    (t) =>
      (duration === 'All' || t.days + ' days' === duration) &&
      [t.name, t.description, t.days + ' days', ...t.destinations.map((d) => d.name)]
        .join(' ')
        .toLowerCase()
        .includes(search.trim().toLowerCase()),
  );
  return (
    <>
      <PageHero
        image="train"
        title="Sri Lanka tour packages"
        subtitle="From three days to two weeks, choose a private itinerary and adapt it to your dates."
      />
      <section className="wrap block-space">
        <div className="section-head">
          <h2>Find your tour</h2>
          <label className="search">
            <Search size={19} />
            <input
              type="search"
              aria-label="Search tours by name or place"
              placeholder="Search tours or places"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </label>
        </div>
        <Filters
          options={['All', ...durationFilters.map((n) => n + ' days')]}
          label="Trip duration"
          value={duration}
          onChange={setDuration}
        />
        <p className="mb-6" role="status">
          {tours.length
            ? tours.length + ' ' + (tours.length === 1 ? 'route' : 'routes') + ' · Prices on request'
            : 'No matching tours. Try another place or duration.'}
        </p>
        {!tours.length && (
          <button
            className="text-link"
            onClick={() => {
              setDuration('All');
              setSearch('');
            }}
          >
            Clear filters
          </button>
        )}
        <div className="grid-three">
          {tours.map((tour) => (
            <PackageCard key={tour.slug} tour={tour} />
          ))}
        </div>
      </section>
      <Callout />
    </>
  );
}
