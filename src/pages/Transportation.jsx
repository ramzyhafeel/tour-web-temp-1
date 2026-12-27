import { Link } from 'react-router-dom';
import { vehicles } from '../data/services';
import PageHero from '../components/ui/PageHero';
import Photo from '../components/ui/Photo';
import FAQAccordion from '../components/ui/FAQAccordion';
export default function Transportation() {
  return (
    <>
      <PageHero
        image="mountains"
        title="Private transportation"
        subtitle="Plan an airport transfer, a ride between hotels or a private vehicle with a driver for your whole trip."
      />
      <section className="wrap block-space">
        <h2>Choose a vehicle</h2>
        <p className="my-6">
          These are examples. Share your passenger and bag counts so we can confirm a suitable vehicle and
          price.
        </p>
        <div className="grid-four">
          {vehicles.map(([image, name, text]) => (
            <article className="option" key={image}>
              <Photo name={image} />
              <h3>{name}</h3>
              <p>{text}</p>
              <Link className="text-link" to={'/customize-tour?service=vehicle-driver&vehicle=' + image}>
                Request {name.toLowerCase()}
              </Link>
            </article>
          ))}
        </div>
        <div className="actions mt-12">
          <Link className="btn" to="/customize-tour?service=airport-transfer">
            Airport transfer
          </Link>
          <Link className="btn" to="/customize-tour?service=hotel-transfer">
            Hotel transfer
          </Link>
        </div>
      </section>
      <FAQAccordion
        title="On the road"
        questions={[
          [
            'What should I include for a pickup?',
            'Give the date, pickup time, flight number or hotel name and your destination. Add the number of bags and note bulky items such as surfboards.',
          ],
          [
            'Can we stop along the way?',
            'Yes, request intermediate stops in the hotel transfer form. The quote will depend on the route and waiting time.',
          ],
          [
            'What does the price cover?',
            'Request an itemised quote covering fuel, parking, tolls, driver expenses and any mileage or waiting limits.',
          ],
        ]}
      />
    </>
  );
}
