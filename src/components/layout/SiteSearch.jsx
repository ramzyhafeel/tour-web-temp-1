import { useRef, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Search,
  ArrowUpRight,
  X,
  TrendingUp,
  Map,
  Compass,
  MessageCircle,
  FaWhatsapp,
  ArrowUp,
  CornerDownLeft,
} from '@ceylon/icons';
import { discovery, discoveryCount, findMatches } from '../../data/search';
import { createWhatsAppLink } from '../../lib/whatsapp';
import Photo from '../ui/Photo';
import styles from '../../styles/site-search.css?inline';

const whatsapp = createWhatsAppLink();
function SearchLinks({ close }) {
  return (
    <div className="finder-shortcuts">
      <Link to="/customize-tour" onClick={close}>
        <Compass size={17} />
        Plan my trip
      </Link>
      <Link to="/map" onClick={close}>
        <Map size={17} />
        Explore the map
      </Link>
      {whatsapp ? (
        <a href={whatsapp}>
          <FaWhatsapp size={17} />
          Ask a local
        </a>
      ) : (
        <Link to="/contact" onClick={close}>
          <MessageCircle size={17} />
          Ask a local
        </Link>
      )}
    </div>
  );
}

export default function SiteSearch({ close }) {
  const dialog = useRef(null);
  const input = useRef(null);
  const body = useRef(null);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('Everything');
  const [cursor, setCursor] = useState(-1);
  const navigate = useNavigate();
  const term = query.trim();
  const results = findMatches(category, query);
  const section = discovery[category];
  const countText = results.length + ' result' + (results.length === 1 ? '' : 's');
  useEffect(() => {
    dialog.current.showModal();
    input.current.focus();
  }, []);
  useEffect(() => {
    if (cursor < 0) body.current.scrollTop = 0;
    else body.current.querySelector('[data-current]')?.scrollIntoView({ block: 'nearest' });
  }, [cursor, category, query]);

  function update(value, tab = category) {
    setCategory(tab);
    setCursor(-1);
    setQuery(value);
    input.current.focus({ preventScroll: true });
  }
  function keys(e) {
    if (e.nativeEvent.isComposing) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      dialog.current.close();
    }
    if (!results.length) return;
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      const step = e.key === 'ArrowDown' ? 1 : -1;
      setCursor((current) =>
        current < 0
          ? step > 0
            ? 0
            : results.length - 1
          : (current + step + results.length) % results.length,
      );
    }
    if (e.key === 'Enter') {
      e.preventDefault();
      close();
      navigate(results[Math.max(cursor, 0)].url);
    }
  }
  return (
    <dialog
      className="site-search"
      ref={dialog}
      aria-labelledby="search-title"
      onClose={close}
      onClick={(event) => {
        if (event.target === dialog.current) dialog.current.close();
      }}
    >
      <style>{styles}</style>
      <div className="finder-top">
        <span className="sr-only" id="finder-keys">
          Use the up and down arrows to choose a result, Enter to open, and Escape to close.
        </span>
        <h2 id="search-title">Find your Sri Lanka</h2>
        <button className="finder-close" aria-label="Close search" onClick={() => dialog.current.close()}>
          <X size={15} />
        </button>
        <div className="finder-input" role="search">
          <Search size={23} />
          <input
            ref={input}
            type="search"
            autoComplete="off"
            autoFocus
            aria-label="Search destinations, tours and pages"
            aria-controls="finder-results"
            aria-describedby="finder-keys"
            value={query}
            onChange={(e) => update(e.target.value)}
            onKeyDown={keys}
          />
          {!query && (
            <span className="finder-hint" aria-hidden="true">
              Try “Sigiriya”
            </span>
          )}
          {query && (
            <button aria-label="Clear search" onClick={() => update('')}>
              <X size={18} />
            </button>
          )}
        </div>
        <div className="finder-tabs" role="group" aria-label="Search category">
          {Object.keys(discovery).map((tab) => (
            <button key={tab} aria-pressed={category === tab} onClick={() => update(query, tab)}>
              {tab}
            </button>
          ))}
        </div>
      </div>
      <div className="finder-body" ref={body}>
        {!term && (
          <>
            <h3>
              <TrendingUp size={14} /> Popular searches
            </h3>
            <div className="finder-pills">
              {section.searches.map((word) => (
                <button key={word} onClick={() => update(word)}>
                  {word}
                </button>
              ))}
            </div>
          </>
        )}
        <h3>{term ? countText : section.title}</h3>
        <span className="sr-only" role="status">
          {cursor < 0 ? countText : results[cursor].name + ', ' + (cursor + 1) + ' of ' + results.length}
        </span>
        <ul id="finder-results" className={term ? 'finder-list' : 'finder-cards'}>
          {results.map(({ name, url, label, category: group, image }, index) => (
            <li key={url}>
              <Link to={url} data-current={cursor === index || undefined} onClick={close}>
                {image && <Photo name={image} sizes={term ? '56px' : '180px'} decorative />}
                <span>
                  <small>{term ? [group, label].filter(Boolean).join(' · ') : label}</small>
                  {name}
                </span>
                {term && <ArrowUpRight size={18} />}
              </Link>
            </li>
          ))}
        </ul>
        {!results.length && (
          <p className="finder-empty">
            Try a different place or activity, or{' '}
            <button onClick={() => update('', 'Everything')}>clear the search</button>.
          </p>
        )}
        <SearchLinks close={close} />
      </div>
      <div className="finder-foot">
        <span aria-hidden="true">
          <kbd>
            <ArrowUp size={11} />
          </kbd>
          <kbd>
            <ArrowUp size={11} />
          </kbd>{' '}
          to move{' '}
          <kbd>
            <CornerDownLeft size={11} />
          </kbd>{' '}
          to open <kbd>Esc</kbd> to close
        </span>
        <span>{discoveryCount} places, tours & experiences</span>
      </div>
    </dialog>
  );
}
