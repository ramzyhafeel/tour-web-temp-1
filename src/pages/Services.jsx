import { Link } from 'react-router-dom';
import { ArrowUpRight, Car, Plane, Hotel, Route, Map } from '@ceylon/icons';
import { services } from '../data/services';
import PageHero from '../components/ui/PageHero';
import { FeatureCard, SectionHeader } from '../components/ui/Collection';
import FAQAccordion from '../components/ui/FAQAccordion';
import { getPackage } from '../data/packages';
export default function Services() {
  return (
    <>
      <PageHero
        image="coast"
        title="Travel services"
        subtitle="Ask for a single ride from the airport or put together a private holiday with transport, stays and activities."
      />
      <section className="wrap block-space split detail">
        <div>
          <div className="kicker">Plan your stay</div>
          <h2>How can we help?</h2>
          <p>
            Choose a service to start your enquiry. If your dates are still open, give us a rough idea of when
            you’d like to travel.
          </p>
          <div className="actions">
            <Link className="text-link" to="/transportation">
              Compare vehicles
            </Link>
            <Link className="text-link" to="/hotels">
              Explore stays
            </Link>
          </div>
        </div>
        <div>
          {services.map(([id, title, detail], i) => {
            const Icon = [Map, Car, Plane, Hotel, Route][i];
            return (
              <Link key={id} className="service" to={'/customize-tour?service=' + id}>
                <Icon />
                <div>
                  <h3>{title}</h3>
                  <p>{detail}</p>
                </div>
                <ArrowUpRight />
              </Link>
            );
          })}
        </div>
      </section>
      <section className="tint">
        <div className="wrap block-space">
          <SectionHeader label="Special interests" title="Ways to travel" />
          <div className="grid-three">
            {['wild-sri-lanka', 'honeymoon-sri-lanka', 'cultural-sri-lanka'].map((slug) => (
              <FeatureCard key={slug} item={{ ...getPackage(slug), url: '/packages/' + slug }} />
            ))}
          </div>
        </div>
      </section>
      <FAQAccordion />
    </>
  );
}
