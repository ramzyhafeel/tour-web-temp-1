import { useState } from 'react';
import { Link } from 'react-router-dom';
import { hotels } from '../data/services';
import { Filters } from '../components/ui/Collection';
import PageHero from '../components/ui/PageHero';
import Photo from '../components/ui/Photo';
import FAQAccordion from '../components/ui/FAQAccordion';
export default function Hotels() {
  const [tier, setTier] = useState('All');
  return (
    <>
      <PageHero
        image="estate"
        title="Hotels & stays"
        subtitle="Mix hillside bungalows, small town hotels and beach retreats across your Sri Lanka itinerary."
      />
      <section className="wrap block-space">
        <h2 className="mb-7">Compare stay styles</h2>
        <Filters
          options={['All', ...hotels.map((h) => h[1])]}
          label="Hotel tier"
          value={tier}
          onChange={setTier}
        />
        <div className="grid-three" aria-live="polite">
          {hotels
            .filter((h) => tier === 'All' || tier === h[1])
            .map(([id, name, image, text]) => (
              <article className="option" key={id}>
                <Photo name={image} />
                <h3>{name}</h3>
                <p>{text}</p>
                <Link className="text-link" to={'/customize-tour?starTier=' + id}>
                  Request {name.toLowerCase()}
                </Link>
              </article>
            ))}
        </div>
      </section>
      <FAQAccordion
        title="Choosing rooms"
        questions={[
          [
            'Can I mix hotel categories?',
            'Yes. You might choose a convenient base for one night in Negombo, a bungalow near the tea fields and a beach resort for the last few days. Specify the mix in your enquiry.',
          ],
          [
            'Which meals should I request?',
            'Choose breakfast for flexible evenings in town. Half board adds dinner, which can be useful at a remote lodge. Full board also includes lunch. Confirm the exact meal arrangements with your quote.',
          ],
          [
            'Are the properties shown available?',
            'Images illustrate the settings. Ask for named properties, room layouts and availability for your dates before you book.',
          ],
        ]}
      />
    </>
  );
}
