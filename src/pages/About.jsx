import { Link } from 'react-router-dom';
import { ArrowRight } from '@ceylon/icons';
import PageHero from '../components/ui/PageHero';
import { Callout } from '../components/ui/Collection';
export default function About() {
  return (
    <>
      <PageHero
        image="hills"
        title="About Ceylon Holidays"
        subtitle="A Sri Lanka travel agency for people who like to take the scenic route."
      />
      <section className="wrap block-space split story">
        <img
          className="portrait"
          src="/images/karunakaran.webp"
          width="640"
          height="640"
          loading="lazy"
          alt="Karunakaran, owner of Ceylon Holidays, standing in front of a white safari jeep with two travellers"
        />
        <div>
          <div className="kicker">Meet the owner</div>
          <h2>Ayubowan, I’m Karunakaran.</h2>
          <p>
            Welcome to Ceylon Holidays. When you tell me about your plans for Sri Lanka, the first thing I
            want to know is what a good day away feels like to you.
          </p>
          <p>
            Perhaps you’d get up before dawn for a safari. Perhaps you’d rather linger over breakfast with a
            view of the hills. Even on the same route, those two holidays need very different plans.
          </p>
          <p>
            Share the places you’ve been dreaming of, who’s coming with you and how much time you have. I’d be
            delighted to help you put the days together.
          </p>
          <Link className="text-link" to="/contact">
            Get in touch <ArrowRight />
          </Link>
        </div>
      </section>
      <Callout />
    </>
  );
}
