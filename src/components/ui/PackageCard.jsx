import { Link } from 'react-router-dom';
import { ArrowUpRight, CalendarDays } from '@ceylon/icons';
import Photo from './Photo';
export default function PackageCard({ tour }) {
  return (
    <Link className="tour" to={'/packages/' + tour.slug}>
      <Photo name={tour.image} />
      <div className="duration">
        <CalendarDays size={16} />
        {tour.days} days · {tour.days - 1} nights
      </div>
      <h3>
        {tour.name}
        <ArrowUpRight />
      </h3>
      <p>{tour.destinations.map((d) => d.name).join(' · ')}</p>
    </Link>
  );
}
