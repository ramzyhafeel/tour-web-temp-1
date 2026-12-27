import { site } from './site';
import { packages } from './packages';
import { destinations } from './destinations';
import { photos } from './gallery';
import { posts } from './blog';

const routes = {
  '/': [
    'Private Sri Lanka Tours & Tailor-Made Holidays',
    'Explore Sri Lanka with Ceylon Holidays. Compare private tours, discover destinations and plan your own route through the hills, ancient cities and coast.',
    'sigiriya',
  ],
  '/packages': [
    'Sri Lanka Tour Packages',
    'Browse private Sri Lanka tour packages from 3 to 14 days, including family holidays, honeymoon itineraries, wildlife tours and beach breaks.',
    'train',
  ],
  '/map': [
    'Interactive Sri Lanka Travel Map',
    'Explore Sri Lanka by region on an interactive map. Find beaches, heritage sites and wildlife parks, then preview guides and private tour routes.',
    'sigiriya',
  ],
  '/destinations': [
    'Sri Lanka Destinations',
    `Explore ${destinations.length} places to visit in Sri Lanka. Find hill country walks, ancient cities, national parks and coastal stays for your private itinerary.`,
    'gardens',
  ],
  '/about': [
    'About Our Sri Lanka Travel Agency',
    'Meet Karunakaran, owner of Ceylon Holidays, and learn how your interests and travel pace shape a private holiday in Sri Lanka.',
    'hills',
  ],
  '/contact': [
    'Contact Ceylon Holidays',
    'Ask about a Sri Lanka itinerary, transfer or hotel stay. Share dates and group details or leave feedback about a journey.',
    'bentota',
  ],
  '/customize-tour': [
    'Plan a Custom Sri Lanka Tour',
    'Build a tailor-made Sri Lanka holiday enquiry with your travel dates, route, interests, preferred vehicle, budget and room choices.',
    'surf',
  ],
  '/services': [
    'Sri Lanka Travel Services',
    'Compare trip planning, hotel arrangements, airport transfers, chauffeur services and private tours for a holiday in Sri Lanka.',
    'coast',
  ],
  '/hotels': [
    'Hotels & Stays in Sri Lanka',
    'Compare accommodation styles in Sri Lanka and request rooms, meal plans and stays suited to each stop on your route.',
    'estate',
  ],
  '/transportation': [
    'Private Drivers & Airport Transfers in Sri Lanka',
    'Choose a vehicle for your Sri Lanka journey. Plan an airport pickup, a transfer between hotels or a multi-day route with a driver.',
    'mountains',
  ],
  '/reviews': [
    'Traveller Reviews',
    'Find Ceylon Holidays guest feedback and share your experience of a private journey in Sri Lanka with the team.',
    'dusk',
  ],
  '/gallery': [
    'Sri Lanka Photo Gallery',
    'See Sri Lanka in photographs, from the railway arches of Ella to wildlife, coastal villages and the heritage sites of the Cultural Triangle.',
    'shore',
  ],
  '/blog': [
    'Sri Lanka Travel Journal',
    'Read practical notes on planning a Sri Lanka itinerary, choosing a safari and exploring Galle Fort on foot.',
    'carriages',
  ],
  '/privacy-policy': [
    'Privacy Policy',
    'Learn how the Ceylon Holidays planner prepares your enquiry, where drafts are saved and what happens when you share a message.',
    'coast',
  ],
  '/terms-and-conditions': [
    'Terms & Conditions',
    'Read how sample itineraries, quotes, availability and booking confirmations work when planning a trip with Ceylon Holidays.',
    'coast',
  ],
};
export const seo = { routes };
const url = (path) => site.domain + path;
const organization = {
  '@type': ['TravelAgency', 'Organization'],
  '@id': url('/#organization'),
  name: site.brand,
  url: url('/'),
  logo: url('/icon-512.png'),
  areaServed: { '@type': 'Country', name: 'Sri Lanka' },
  email: site.email,
  telephone: site.phone,
  ...(site.address && { address: site.address }),
  ...(site.socials.length && { sameAs: site.socials.map(([, href]) => href) }),
};
const org = { '@id': organization['@id'] };
export function getSeoForPath(path) {
  const [, base, slug, extra] = path.split('/');
  const item =
    !extra &&
    slug &&
    path === '/' + base + '/' + slug &&
    { packages, destinations, blog: posts }[base]?.find?.((entry) => entry.slug === slug);
  const found = Boolean(routes[path] || item);
  const [label, description, image] = item
    ? [item.name, item.description, item.image]
    : routes[path] || [
        'Page Not Found',
        'Return to Ceylon Holidays or browse private tours in Sri Lanka.',
        'mountains',
      ];
  const name =
    item && base === 'packages'
      ? label + ' – ' + item.days + ' Day Tour'
      : item && base === 'destinations'
        ? label + ' Travel Guide, Sri Lanka'
        : label;
  const title = path === '/contact' ? name : name + ' | ' + site.brand;
  const canonical = url(found ? path : '/404');
  const ogImage = url('/images/' + image + '-share.jpg');
  const article = Boolean(item && base === 'blog');
  const graph = [
    organization,
    { '@type': 'WebSite', '@id': url('/#site'), url: url('/'), name: site.brand, publisher: org },
  ];
  if (found) {
    graph.push({
      '@type': path === '/about' ? 'AboutPage' : path === '/contact' ? 'ContactPage' : 'WebPage',
      name: title,
      url: canonical,
      description,
      isPartOf: { '@id': url('/#site') },
      image: ogImage,
    });
    if (path !== '/') {
      const links = [['Home', '/'], ...(item ? [[routes['/' + base][0], '/' + base]] : []), [label, path]];
      graph.push({
        '@type': 'BreadcrumbList',
        itemListElement: links.map(([name, to], i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name,
          item: url(to),
        })),
      });
    }
    if (item) {
      const common = { name: label, description, url: canonical, image: ogImage };
      if (article)
        graph.push({
          ...common,
          '@type': 'BlogPosting',
          headline: label,
          author: org,
          publisher: org,
          mainEntityOfPage: canonical,
        });
      if (base === 'destinations')
        graph.push({
          ...common,
          '@type': 'TouristDestination',
          containedInPlace: { '@type': 'Country', name: 'Sri Lanka' },
        });
      if (base === 'packages')
        graph.push({
          ...common,
          '@type': 'TouristTrip',
          provider: org,
          itinerary: {
            '@type': 'ItemList',
            itemListElement: item.destinations.map((d, i) => ({
              '@type': 'ListItem',
              position: i + 1,
              name: d.name,
              url: url('/destinations/' + d.slug),
            })),
          },
        });
    }
  }
  return {
    title,
    description,
    canonical,
    ogImage,
    alt: photos[image],
    type: article ? 'article' : 'website',
    robots: found ? 'index, follow' : 'noindex, follow',
    jsonLd: { '@context': 'https://schema.org', '@graph': graph },
  };
}
