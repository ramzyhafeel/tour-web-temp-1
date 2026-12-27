import { useEffect } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import { ArrowRight } from '@ceylon/icons';
import { getDestination, destinations } from '../data/destinations';
import { packages } from '../data/packages';
import { SectionHeader, PlaceCard } from '../components/ui/Collection';
import PackageCard from '../components/ui/PackageCard';
import PageHero from '../components/ui/PageHero';
import NotFound from './NotFound';
export default function DestinationDetails() {
  const { slug } = useParams();
  const place = getDestination(slug);
  const { hash } = useLocation();
  useEffect(() => {
    if (hash === '#experience') document.getElementById('experience')?.scrollIntoView({ block: 'start' });
  }, [hash, slug]);
  if (!place) return <NotFound />;
  const tours = packages.filter((t) => t.destinations.includes(place)).slice(0, 3);
  const nearby = destinations
    .filter((d) => d !== place)
    .sort((a, b) => Number(b.category === place.category) - Number(a.category === place.category))
    .slice(0, 3);
  return (
    <>
      <PageHero
        title={place.name}
        parent={['Destinations', '/destinations']}
        image={place.image}
        subtitle={place.description}
      />
      <section id="experience" className="wrap block-space split detail">
        <div>
          <div className="kicker">
            {place.region} · {place.category}
          </div>
          <h2>Time in {place.name}</h2>
          <p>{place.experience}</p>
          <p>{place.tip}</p>
        </div>
        <aside className="box">
          <h2>Include {place.name}</h2>
          <p>Build a private route around this stop and choose your travel dates and accommodation.</p>
          <Link className="btn" to={'/customize-tour?destination=' + encodeURIComponent(place.name)}>
            Add to my trip <ArrowRight />
          </Link>
        </aside>
      </section>
      {tours.length > 0 && (
        <section className="tint">
          <div className="wrap block-space">
            <SectionHeader
              title={'Tours through ' + place.name}
              label="Trip ideas"
              link={['All tours', '/packages']}
            />
            <div className="grid-three">
              {tours.map((t) => (
                <PackageCard key={t.slug} tour={t} />
              ))}
            </div>
          </div>
        </section>
      )}
      <section className="wrap block-space">
        <SectionHeader
          title="More destinations"
          label="Keep exploring"
          link={['All destinations', '/destinations']}
        />
        <div className="grid-three destinations">
          {nearby.map((d) => (
            <PlaceCard key={d.slug} place={d} />
          ))}
        </div>
      </section>
    </>
  );
}
