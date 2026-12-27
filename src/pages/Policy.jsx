import { Link } from 'react-router-dom';
import PageHero from '../components/ui/PageHero';
const privacy = [
  [
    'Planning a trip',
    'The planner and contact form prepare a message in your browser. We don’t send form entries to a server when you preview, copy or download a draft. A saved copy stays on your device until you delete it.',
  ],
  [
    'Sharing your details',
    'If you choose WhatsApp or email, your draft is passed to that provider so you can review and send it. Its privacy practices apply. Opening a WhatsApp link may put the draft in your browser history. Leave out passport numbers, payment details and sensitive medical information.',
  ],
  [
    'Website visits',
    'Our fonts and travel photos load locally. We use no advertising cookies. Hosting providers may process request information including your IP address to deliver the site.',
  ],
  [
    'Interactive map',
    'When you open the map, your browser requests map images from OpenStreetMap or, if selected, OpenTopoMap or NASA GIBS. The provider receives your IP address and the map area you view. Searches and filters run in your browser. The map does not request your device location.',
  ],
  [
    'Your questions',
    'Use our contact page to ask about the use, correction or removal of information you have shared.',
  ],
];
const terms = [
  [
    'Planning and quotes',
    'Routes, activities, vehicles and hotel categories illustrate possible trips. Dates, availability, inclusions and prices need written confirmation. A draft or sent enquiry does not reserve a service.',
  ],
  [
    'Before booking',
    'Review the proposed schedule, currency, total cost, payment dates, change policy and cancellation terms for your specific trip. Ask about any missing details before you agree.',
  ],
  [
    'Changes on the road',
    'Weather, access restrictions and third-party timetables can affect the route. Wildlife sightings cannot be guaranteed. Discuss alternative arrangements when finalising your plans.',
  ],
];
export default function Policy({ isPrivacy = false }) {
  return (
    <>
      <PageHero title={isPrivacy ? 'Privacy policy' : 'Terms and conditions'} image="coast" />
      <article className="reading wrap block-space">
        {(isPrivacy ? privacy : terms).map(([h, p]) => (
          <section key={h}>
            <h2>{h}</h2>
            <p>{p}</p>
          </section>
        ))}
        <Link className="text-link" to="/contact">
          Contact Ceylon Holidays
        </Link>
      </article>
    </>
  );
}
