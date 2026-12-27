import { Link } from 'react-router-dom';
import { ArrowRight } from '@ceylon/icons';
import { destinations } from '../../data/destinations';
import { packages } from '../../data/packages';
import { posts } from '../../data/blog';
import { SectionHeader, PlaceCard, Callout, FeatureCard } from '../ui/Collection';
import IslandExplorer from './IslandExplorer';
import DestinationMap from './DestinationMap';
import FeaturedTours from './FeaturedTours';
import TravelMoments from './TravelMoments';
import FAQAccordion from '../ui/FAQAccordion';

function Total({ total, label, to }) {
  return (
    <Link to={to}>
      <span className="sr-only">{total} </span>
      <strong className="tally" aria-hidden="true">
        <span>
          {Array.from({ length: total + 1 }, (_, i) => (
            <span key={i}>{i}</span>
          ))}
        </span>
      </strong>
      {label}
    </Link>
  );
}

export default function HomeBelowFold() {
  return (
    <div className="home-sections">
      <DestinationMap />
      <section id="local-welcome" className="wrap split block-space story" aria-labelledby="welcome-title">
        <img
          className="portrait"
          src="/images/karunakaran.webp"
          width="640"
          height="640"
          loading="lazy"
          alt="Karunakaran of Ceylon Holidays beside a safari jeep with two travellers"
        />
        <div>
          <div className="island-ribbon">Ceylon Holidays</div>
          <h2 id="welcome-title">
            A local <span>welcome</span>
          </h2>
          <p>
            Ayubowan! I’m Karunakaran, the owner of Ceylon Holidays. Tell me what you’d like to wake up to in
            Sri Lanka. A train winding past the tea fields? Fishing boats coming in with the morning catch?
          </p>
          <p>We’ll start there and work out the route, the stays and the drives in between.</p>
          <div className="island-totals">
            <Total total={destinations.length} label="Destinations" to="/destinations" />
            <Total total={packages.length} label="Private tours" to="/packages" />
          </div>
          <Link className="text-link" to="/about">
            Meet Karunakaran <ArrowRight />
          </Link>
        </div>
      </section>
      <FeaturedTours />
      <IslandExplorer />
      <section className="wrap block-space">
        <SectionHeader
          label="Island highlights"
          title="Places to explore"
          link={['All destinations', '/destinations']}
        />
        <div className="grid-four">
          {destinations.slice(1, 5).map((place) => (
            <PlaceCard key={place.slug} place={place} />
          ))}
        </div>
      </section>
      <section className="wrap block-space journal">
        <SectionHeader
          label="Travel journal"
          title="Notes from Sri Lanka"
          link={['Read the journal', '/blog']}
        />
        <div className="grid-three">
          {posts.map((item) => (
            <FeatureCard key={item.slug} item={item} />
          ))}
        </div>
      </section>
      <TravelMoments />
      <FAQAccordion />
      <Callout />
    </div>
  );
}
