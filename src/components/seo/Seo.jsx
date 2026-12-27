import { useEffect, useRef } from 'react';

function setMeta(name, content) {
  if (!content) return;
  let el = document.querySelector(`meta[name="${name}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute('name', name);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function setPropertyMeta(property, content) {
  if (!content) return;
  let el = document.querySelector(`meta[property="${property}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute('property', property);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function setCanonical(href) {
  if (!href) return;
  let link = document.querySelector(`link[rel="canonical"]`);
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

function setJsonLd(id, json) {
  const existing = document.getElementById(id);
  if (!json || (Array.isArray(json) && json.length === 0)) {
    if (existing) existing.remove();
    return;
  }
  const script = existing || document.createElement('script');
  script.type = 'application/ld+json';
  script.id = id;
  script.text = JSON.stringify(json);
  if (!existing) document.head.appendChild(script);
}

export default function Seo({ path }) {
  const hasNavigated = useRef(false);
  const initialPath = useRef(path);

  useEffect(() => {
    // The first homepage load uses its static head. After navigation, restore
    // homepage metadata too (including robots after visiting a missing page).
    if (path !== initialPath.current) hasNavigated.current = true;
    const staticPath = document.getElementById('root')?.dataset.prerendered;
    if (!hasNavigated.current && staticPath === path) {
      return undefined;
    }
    hasNavigated.current = true;

    let cancelled = false;

    if (import.meta.env.SSR) return;
    import('../../data/seo').then(({ getSeoForPath }) => {
      if (cancelled) return;
      const metaData = getSeoForPath(path.replace(/\/$/, '') || '/');

      const title = metaData.title;
      const description = metaData.description;
      const canonical = metaData.canonical;
      const robots = metaData.robots || 'index, follow';
      const ogImage = metaData.ogImage;

      // Document title and primary SEO meta
      document.title = title;
      setMeta('description', description);
      setMeta('robots', robots);
      setCanonical(canonical);

      // OpenGraph
      setPropertyMeta('og:type', metaData.type);
      setPropertyMeta('og:site_name', 'Ceylon Holidays');
      setPropertyMeta('og:locale', 'en_US');
      setPropertyMeta('og:title', title);
      setPropertyMeta('og:description', description);
      setPropertyMeta('og:url', canonical);
      setPropertyMeta('og:image', ogImage);
      setPropertyMeta('og:image:secure_url', ogImage);
      setPropertyMeta('og:image:type', 'image/jpeg');
      setPropertyMeta('og:image:width', '1200');
      setPropertyMeta('og:image:height', '630');
      setPropertyMeta('og:image:alt', metaData.alt);

      // Twitter Card
      setMeta('twitter:card', 'summary_large_image');
      setMeta('twitter:title', title);
      setMeta('twitter:description', description);
      setMeta('twitter:image', ogImage);
      setMeta('twitter:image:alt', metaData.alt);

      // JSON-LD Structured Data
      const jsonLd = metaData.jsonLd;
      setJsonLd('jsonld-route', jsonLd);
    });

    return () => {
      cancelled = true;
    };
  }, [path]);

  return null;
}
