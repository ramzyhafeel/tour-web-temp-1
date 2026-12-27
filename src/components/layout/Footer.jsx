import { showArrival } from '../../lib/arrival';
import { Link, useLocation } from 'react-router-dom';
import { ArrowUp, ArrowUpRight, FaWhatsapp } from '@ceylon/icons';
import { site, moreLinks } from '../../data/site';
import { createWhatsAppLink } from '../../lib/whatsapp';
import Brand from './Brand';
export default function Footer() {
  const { pathname } = useLocation();
  return (
    <footer>
      <div className="wrap">
        <div className="foot-grid">
          <div>
            <Brand />
            <p>Private tours and tailor-made holidays across Sri Lanka.</p>
            <Link className="text-link" to="/customize-tour">
              Plan your trip <ArrowUpRight />
            </Link>
          </div>
          <div>
            <h2>Explore</h2>
            {[
              ['Tour packages', '/packages'],
              ['Destinations', '/destinations'],
              ['Gallery', '/gallery'],
              ...moreLinks.slice(3),
            ].map(([name, url]) => (
              <Link key={url} to={url}>
                {name}
              </Link>
            ))}
          </div>
          <div>
            <h2>Travel with us</h2>
            {[['Services', '/services'], ...moreLinks.slice(0, 2), ['About us', '/about']].map(
              ([name, url]) => (
                <Link key={url} to={url}>
                  {name}
                </Link>
              ),
            )}
          </div>
          <div>
            <h2>Connect</h2>
            <Link to="/contact">Contact us</Link>
            <Link to="/reviews">Traveller reviews</Link>
            {site.email && <a href={'mailto:' + site.email}>{site.email}</a>}
            {site.whatsappNumber && <a href={createWhatsAppLink()}>WhatsApp</a>}
            {site.socials.map(([name, url]) => (
              <a key={name} href={url}>
                {name}
              </a>
            ))}
          </div>
        </div>
        <div className="foot-base">
          <span>© {site.year} Ceylon Holidays</span>
          <Link to="/privacy-policy">Privacy policy</Link>
          <Link to="/terms-and-conditions">Terms &amp; conditions</Link>
          {pathname === '/' && (
            <button className="replay" onClick={() => showArrival(true)}>
              Replay welcome
            </button>
          )}
          <a href="#main">
            Back to top <ArrowUp size={16} />
          </a>
        </div>
      </div>
      {site.whatsappNumber && (
        <a className="chat" aria-label="Enquire on WhatsApp" href={createWhatsAppLink()}>
          <FaWhatsapp size={27} />
        </a>
      )}
    </footer>
  );
}
