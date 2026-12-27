import { Link } from 'react-router-dom';
import { site } from '../data/site';
import PageHero from '../components/ui/PageHero';
export default function Reviews() {
  return (
    <>
      <PageHero
        title="Traveller reviews"
        image="dusk"
        subtitle="Feedback from people who have travelled with Ceylon Holidays."
      />
      <section className="wrap block-space split detail">
        <div>
          <h2>Guest feedback</h2>
          {site.reviews.length ? (
            site.reviews.map(([name, url]) => (
              <a key={name} href={url} className="text-link">
                {name}
              </a>
            ))
          ) : (
            <p>There are no verified guest reviews to display yet.</p>
          )}
        </div>
        <div className="box">
          <h2>Share your trip</h2>
          <p>
            What stayed with you after your journey? We’d love to hear what worked well and what we could
            improve.
          </p>
          <Link className="btn" to="/contact?topic=feedback">
            Leave feedback
          </Link>
        </div>
      </section>
    </>
  );
}
