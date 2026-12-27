const base = new URL(import.meta.env.VITE_SITE_URL || 'https://ceylon-holidays.example');
if (
  base.protocol !== 'https:' ||
  base.pathname !== '/' ||
  base.username ||
  base.password ||
  base.search ||
  base.hash
)
  throw new Error('VITE_SITE_URL must be an HTTPS origin');
const publicLink = (url) => (/^https:\/\/[^\s]+$/.test(url) ? url : undefined);
export const site = {
  brand: 'Ceylon Holidays',
  owner: 'Karunakaran',
  year: import.meta.env.VITE_BUILD_YEAR,
  domain: base.origin,
  whatsappNumber: /^[1-9]\d{7,14}$/.test(import.meta.env.VITE_VERIFIED_WHATSAPP)
    ? import.meta.env.VITE_VERIFIED_WHATSAPP
    : undefined,
  email: /^[^\s@?&#]+@[^\s@?&#]+\.[^\s@?&#]+$/.test(import.meta.env.VITE_EMAIL)
    ? import.meta.env.VITE_EMAIL
    : undefined,
  phone: /^\+[1-9][\d ]{7,21}$/.test(import.meta.env.VITE_PHONE) ? import.meta.env.VITE_PHONE : undefined,
  address: import.meta.env.VITE_ADDRESS,
  socials: [
    ['Instagram', import.meta.env.VITE_INSTAGRAM],
    ['Facebook', import.meta.env.VITE_FACEBOOK],
  ].filter(([, url]) => publicLink(url)),
  reviews: [
    ['Tripadvisor', import.meta.env.VITE_TRIPADVISOR],
    ['Google reviews', import.meta.env.VITE_GOOGLE_REVIEWS],
    ['Write a review', import.meta.env.VITE_WRITE_REVIEW],
  ].filter(([, url]) => publicLink(url)),
};
export const navLinks = [
  ['Home', '/'],
  ['Tour packages', '/packages'],
  ['Destinations', '/destinations'],
  ['Services', '/services'],
  ['Gallery', '/gallery'],
  ['About us', '/about'],
  ['Contact', '/contact'],
];
export const moreLinks = [
  ['Transportation', '/transportation'],
  ['Hotels', '/hotels'],
  ['Reviews', '/reviews'],
  ['Travel journal', '/blog'],
  ['Interactive map', '/map'],
];
