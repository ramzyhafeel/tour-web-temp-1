import { destinations, getDestination } from './destinations';
import { packages } from './packages';
import { navLinks, moreLinks } from './site';
import { posts } from './blog';

const experiences = [
  ['ella', 'Ride the hill country train', 'Ella train railway bridge'],
  ['yala', 'Take a safari in Yala', 'Safari wildlife leopards'],
  ['nuwara-eliya', 'Taste Ceylon tea', 'Tea gardens estates'],
  ['sigiriya', 'Climb Lion Rock', 'Water gardens fortress'],
  ['galle', 'Walk the Galle Fort ramparts', 'Lighthouse heritage'],
  ['arugam-bay', 'Surf at Arugam Bay', 'Surfing beaches'],
  ['udawalawe', 'Look for elephants in Udawalawe', 'Safari nature wildlife'],
  ['mirissa', 'Watch the sunset at Coconut Tree Hill', 'Beaches palms'],
];

const places = destinations.map((d) => ({
  name: d.name,
  url: '/destinations/' + d.slug,
  image: d.image,
  category: 'Places',
  label: d.region,
  keywords: [
    d.category,
    d.region,
    d.description,
    d.experience,
    d.tip,
    d.category === 'Wildlife' ? 'safari' : '',
    d.category === 'Beach' ? 'beaches' : '',
  ].join(' '),
}));
const tours = packages.map((p) => ({
  name: p.name,
  url: '/packages/' + p.slug,
  image: p.image,
  category: 'Tours',
  label: p.days + ' days',
  keywords: [p.description, p.days + ' days', ...p.destinations.flatMap((d) => [d.name, d.category])].join(
    ' ',
  ),
}));
const activities = experiences.map(([slug, name, keywords]) => {
  const d = getDestination(slug);
  return {
    name,
    url: '/destinations/' + slug + '#experience',
    image: d.image,
    category: 'Experiences',
    label: d.name,
    keywords: keywords + ' ' + d.name,
  };
});
const journal = posts.map((p) => ({
  name: p.name,
  url: p.url || '/blog/' + p.slug,
  category: 'Journal',
  label: 'Article',
  image: p.image,
  keywords: p.description,
}));
const pages = [...navLinks, ...moreLinks, ['Plan your trip', '/customize-tour']].map(([name, url]) => ({
  name,
  url,
  category: 'Page',
  label: '',
  keywords: '',
}));
const directory = [...places, ...tours, ...activities, ...journal, ...pages];

export const discovery = {
  Everything: {
    searches: ['Sigiriya', 'Safari', 'Ella train', 'Beaches', 'Tea', 'Kandy'],
    title: 'Where travellers start',
    cards: ['sigiriya', 'kandy', 'ella', 'nuwara-eliya'].map((slug) =>
      places.find((p) => p.url === '/destinations/' + slug),
    ),
  },
  Places: {
    searches: ['South Coast', 'Wildlife', 'Hill Country', 'Culture'],
    title: 'Places to explore',
    cards: places,
  },
  Tours: {
    searches: ['7 days', 'Family', 'Beach', 'Wildlife', 'Honeymoon'],
    title: 'Private tours',
    cards: tours,
  },
  Experiences: {
    searches: ['Safari', 'Train', 'Tea', 'Surf', 'Sunset'],
    title: 'Things to do',
    cards: activities,
  },
};
export const discoveryCount = places.length + tours.length + activities.length;

export function findMatches(tab, query) {
  const term = query.trim().toLowerCase();
  if (!term) return discovery[tab].cards;
  const words = term.split(/\s+/);
  const within = tab === 'Everything' ? directory : discovery[tab].cards;
  const rank = (item) =>
    item.name.toLowerCase() === term ? 0 : item.name.toLowerCase().includes(term) ? 1 : 2;
  return within
    .filter((item) => {
      const text = [item.name, item.category, item.label, item.keywords].join(' ').toLowerCase();
      return words.every((word) => text.includes(word));
    })
    .sort((a, b) => rank(a) - rank(b));
}
