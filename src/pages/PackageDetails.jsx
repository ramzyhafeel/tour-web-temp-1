import { Link, useParams } from 'react-router-dom';
import { ArrowRight, Plus } from '@ceylon/icons';
import { getPackage, packages } from '../data/packages';
import PageHero from '../components/ui/PageHero';
import PackageCard from '../components/ui/PackageCard';
import { SectionHeader } from '../components/ui/Collection';
import NotFound from './NotFound';
export default function PackageDetails() {
  const { slug } = useParams();
  const tour = getPackage(slug);
  if (!tour) return <NotFound />;
  return (
    <div key={slug}>
      <PageHero
        title={tour.name}
        image={tour.image}
        parent={['Tour packages', '/packages']}
        subtitle={tour.description}
      />
      <section className="wrap block-space split detail">
        <div>
          <div className="kicker">
            {tour.days} days · {tour.days - 1} nights
          </div>
          <h2>Day by day</h2>
          <p className="mb-6">Suggested itinerary · Select a day for details.</p>
          {tour.itinerary.map(({ place, title, detail }, i) => (
            <details key={i} open={i === 0}>
              <summary>
                <span>Day {i + 1}</span>
                {title}
                <Plus />
              </summary>
              <p>{detail}</p>
              <Link className="text-link" to={'/destinations/' + place.slug}>
                Explore {place.name} <ArrowRight />
              </Link>
            </details>
          ))}
        </div>
        <aside className="box">
          <h2>Make it yours</h2>
          <p>{tour.destinations.map((d) => d.name).join(' → ')}</p>
          <p>
            Request a private vehicle and driver, or add hotels with breakfast and dinner. Tell us which
            activities to include in your quote.
          </p>
          <strong>Price on request</strong>
          <Link className="btn" to={'/customize-tour?package=' + slug}>
            Customise this tour <ArrowRight />
          </Link>
          <Link className="text-link" to={'/contact?package=' + slug}>
            Ask about this tour
          </Link>
        </aside>
      </section>
      <section className="tint">
        <div className="wrap block-space">
          <SectionHeader label="More ideas" title="Other private tours" link={['All tours', '/packages']} />
          <div className="grid-three">
            {packages
              .filter((p) => p !== tour)
              .sort((a, b) => Math.abs(a.days - tour.days) - Math.abs(b.days - tour.days))
              .slice(0, 3)
              .map((p) => (
                <PackageCard key={p.slug} tour={p} />
              ))}
          </div>
        </div>
      </section>
    </div>
  );
}
