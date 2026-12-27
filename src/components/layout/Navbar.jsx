import { useEffect, useRef, useState, lazy, Suspense } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { ArrowUpRight, ChevronDown, Menu, X, Search, Mail, FaWhatsapp } from '@ceylon/icons';
import { navLinks, moreLinks, site } from '../../data/site';
import { createWhatsAppLink } from '../../lib/whatsapp';
import Brand from './Brand';
import { ChristmasLights } from '../ChristmasDecor';
const PlanMyTripModal = lazy(() => import('../ui/PlanMyTripModal'));
const SiteSearch = lazy(() => import('./SiteSearch'));
function NavItem({ item: [label, to] }) {
  return (
    <NavLink to={to} end={to === '/'}>
      {label}
    </NavLink>
  );
}
export default function Navbar() {
  const [planning, setPlanning] = useState(false);
  const [searching, setSearching] = useState(false);
  const header = useRef(null);
  const menu = useRef(null);
  const extra = useRef(null);
  const location = useLocation();
  useEffect(() => {
    const close = (event) => {
      if (
        (event.ctrlKey || event.metaKey) &&
        event.key?.toLowerCase() === 'k' &&
        !document.querySelector('dialog[open]')
      ) {
        event.preventDefault();
        setSearching(true);
      }
      if (!extra.current.contains(event.target) || event.key === 'Escape') {
        if (event.key === 'Escape' && extra.current.open) extra.current.querySelector('summary').focus();
        extra.current.open = false;
      }
    };
    document.addEventListener('pointerdown', close);
    document.addEventListener('keydown', close);
    document.addEventListener('focusin', close);
    return () => {
      document.removeEventListener('pointerdown', close);
      document.removeEventListener('keydown', close);
      document.removeEventListener('focusin', close);
    };
  }, []);
  useEffect(() => {
    menu.current.close();
    extra.current.open = false;
    const bar = header.current;
    bar.removeAttribute('data-hidden');
    let anchor = window.scrollY;
    function update() {
      const bottom = document.documentElement.scrollHeight - window.innerHeight;
      const y = Math.max(0, Math.min(window.scrollY, bottom));
      // Ignore small trackpad reversals and overscroll at the edges.
      if (y > 12 && Math.abs(y - anchor) < 6) return;
      const hide = y > 40 && y > anchor && !extra.current.open && !menu.current.open;
      bar.toggleAttribute('data-hidden', hide);
      anchor = y;
    }
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, [location]);
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header ref={header} className="topbar solid">
        <ChristmasLights />
        <div className="wide header-inner">
          <Brand />
          <nav className="desktop-nav" aria-label="Main">
            {navLinks.map((item) =>
              item[1] === '/services' ? (
                <details key={item[1]} ref={extra} className="dropdown">
                  <summary>
                    Services <ChevronDown size={14} />
                  </summary>
                  <div>
                    {[item, ...moreLinks.slice(0, 2)].map((link) => (
                      <NavItem key={link[1]} item={link} />
                    ))}
                  </div>
                </details>
              ) : (
                <NavItem key={item[1]} item={item} />
              ),
            )}
          </nav>
          <div className="header-tools flex items-center gap-3">
            <button
              className="header-search"
              aria-label="Search Ceylon Holidays"
              aria-haspopup="dialog"
              aria-keyshortcuts="Control+K Meta+K"
              onClick={() => setSearching(true)}
            >
              <Search size={15} />
              <span>Search</span>
              <kbd>Ctrl K</kbd>
            </button>
            {site.whatsappNumber ? (
              <a className="header-message" href={createWhatsAppLink()}>
                <FaWhatsapp size={18} />
                WhatsApp
              </a>
            ) : (
              <Link className="header-message" to="/contact">
                <Mail size={16} />
                Enquire
              </Link>
            )}
            <button className="btn gold header-cta" onClick={() => setPlanning(true)}>
              Plan your trip <ArrowUpRight />
            </button>
            <button
              className="menu-toggle"
              aria-label="Open navigation"
              aria-haspopup="dialog"
              onClick={() => menu.current.showModal()}
            >
              <Menu />
            </button>
          </div>
        </div>
      </header>
      <dialog className="drawer" ref={menu} aria-label="Navigation">
        <div className="flex justify-between items-center">
          <Brand />
          <button className="circle" onClick={() => menu.current.close()} aria-label="Close navigation">
            <X />
          </button>
        </div>
        <nav aria-label="Mobile">
          <button
            className="drawer-search"
            onClick={() => {
              menu.current.close();
              setSearching(true);
            }}
          >
            <Search size={17} /> Search the site
          </button>
          {[...navLinks, ...moreLinks].map((item) => (
            <NavItem item={item} key={item[1]} />
          ))}
        </nav>
        <Link className="btn gold" to="/customize-tour">
          Plan your trip <ArrowUpRight />
        </Link>
      </dialog>
      {searching && (
        <Suspense fallback={null}>
          <SiteSearch close={() => setSearching(false)} />
        </Suspense>
      )}
      {planning && (
        <Suspense fallback={null}>
          <PlanMyTripModal close={() => setPlanning(false)} />
        </Suspense>
      )}
    </>
  );
}
