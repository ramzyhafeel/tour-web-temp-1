import { mapStops } from './mapStops';

// Representative geographic points (latitude, longitude), separate from the illustrated map.
// Park coordinates represent the area, not a recommended entrance. See MAP.md.
const locations = {
  sigiriya: [
    [7.95694, 80.75972],
    ['Lion Rock', 'Water gardens', 'Frescoes', 'Pidurangala'],
  ],
  kandy: [
    [7.2931, 80.635],
    ['Temple of the Tooth', 'Kandy Lake', 'Peradeniya gardens'],
  ],
  ella: [
    [6.87528, 81.03833],
    ['Nine Arch Bridge', 'Little Adam’s Peak', 'Tea trails'],
  ],
  'nuwara-eliya': [
    [6.96667, 80.76667],
    ['Tea tasting', 'Lake Gregory', 'Hill gardens'],
  ],
  galle: [
    [6.02583, 80.2175],
    ['Galle Fort', 'Lighthouse', 'Rampart walk'],
  ],
  mirissa: [
    [5.94583, 80.45972],
    ['Coconut Tree Hill', 'Fishing harbour', 'Beach walks'],
  ],
  udawalawe: [
    [6.43833, 80.88833],
    ['Elephants', 'Reservoir birds', 'Jeep safari'],
  ],
  yala: [
    [6.55, 81.5],
    ['Leopard habitat', 'Lagoon birds', 'Elephants', 'Jeep safari'],
  ],
  anuradhapura: [
    [8.335, 80.41083],
    ['Sacred Bodhi tree', 'Ruwanwelisaya', 'Twin ponds'],
  ],
  trincomalee: [
    [8.56667, 81.23333],
    ['Koneswaram Temple', 'Fort Frederick', 'Uppuveli'],
  ],
  'arugam-bay': [
    [6.85, 81.833],
    ['Surf breaks', 'Lagoon walks', 'Fishing boats'],
  ],
  colombo: [
    [6.93444, 79.84278],
    ['Pettah markets', 'Galle Face Green', 'Oceanfront walks'],
  ],
};

export const categories = {
  Culture: ['Heritage', '#d6531d'],
  Wildlife: ['Wildlife', '#00795c'],
  Beach: ['Beaches', '#0075af'],
  Mountains: ['Highlands', '#0a873d'],
  City: ['City', '#6654c5'],
};

export const mapLocations = mapStops.map((place) => {
  const [point, highlights] = locations[place.slug];
  const [categoryName, color] = categories[place.category];
  return {
    ...place,
    point,
    highlights,
    categoryName,
    color,
    keywords: [
      place.name,
      place.category,
      categoryName,
      place.region,
      place.ribbon,
      place.description,
      ...highlights,
    ]
      .join(' ')
      .toLowerCase(),
  };
});
