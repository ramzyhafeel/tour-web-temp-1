import { Link } from 'react-router-dom';
import PageHero from '../components/ui/PageHero';
export default function NotFound() {
  return (
    <>
      <PageHero
        image="mountains"
        title="Page not found"
        label="404"
        subtitle="This address doesn’t lead to a page on Ceylon Holidays."
      />
      <div className="actions wrap block-space">
        <Link className="btn" to="/">
          Back home
        </Link>
        <Link className="text-link" to="/packages">
          Explore tours
        </Link>
      </div>
    </>
  );
}
