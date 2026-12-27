import { useState } from 'react';
import { destinations, destinationCategories } from '../data/destinations';
import { PlaceCard, Filters, Callout } from '../components/ui/Collection';
import PageHero from '../components/ui/PageHero';
export default function Destinations() {
  const [category, setCategory] = useState('All');
  const places = destinations.filter((d) => category === 'All' || d.category === category);
  return (
    <>
      <PageHero
        image="gardens"
        title="Destinations"
        subtitle="Find a corner of Sri Lanka to call home for a few days, from the Cultural Triangle to the east coast."
      />
      <section className="wrap block-space">
        <h2 className="mb-8">Explore the island</h2>
        <Filters
          label="Place category"
          options={destinationCategories}
          value={category}
          onChange={setCategory}
        />
        <div className="grid-three destinations" aria-live="polite">
          {places.map((place) => (
            <PlaceCard place={place} key={place.slug} />
          ))}
        </div>
      </section>
      <Callout />
    </>
  );
}
