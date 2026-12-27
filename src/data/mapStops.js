import { getDestination } from './destinations';

// x/y are percentages of the illustrated artwork, not geographic coordinates.
// Distances are rounded straight-line estimates from central Colombo in km.
const stops = [
  ['sigiriya', 49, 39, 'Lion Rock', 'Early morning', 150, 'Water gardens & frescoes'],
  ['kandy', 43, 51, 'Temple city', 'Late afternoon', 95, 'Lake walks & temples'],
  ['ella', 63, 67, 'Scenic railway', 'Early morning', 130, 'Nine Arch Bridge'],
  ['nuwara-eliya', 50, 60, 'Tea country', 'Morning', 100, 'Tea estates & lake walks'],
  ['galle', 25, 81, 'Inside the fort', 'Late afternoon', 110, 'Ramparts & lighthouse'],
  ['mirissa', 40, 90, 'Palm-fringed bay', 'Sunset', 130, 'Coconut Tree Hill'],
  [
    'udawalawe',
    54,
    74.75,
    'Elephant country',
    'Year-round · early morning',
    130,
    'Elephant herds & reservoir birds',
  ],
  ['yala', 74, 76, 'Safari trails', 'Early morning', 195, 'Leopards & elephants'],
  ['anuradhapura', 35, 28, 'Sacred city', 'Early morning', 170, 'Stupas & ancient pools'],
  ['trincomalee', 64, 24, 'Eastern shores', 'Morning', 240, 'Koneswaram Temple'],
  ['arugam-bay', 87, 62, 'Surf country', 'Early morning', 220, 'Surf breaks & lagoons'],
  ['colombo', 16, 54, 'Oceanfront city', 'Late afternoon', 0, 'Pettah & Galle Face'],
];

export const mapStops = stops.map(([slug, x, y, ribbon, visit, km, landmark]) => {
  const place = getDestination(slug);
  return {
    ...place,
    shortName: slug === 'udawalawe' ? 'Udawalawe' : place.name,
    x,
    y,
    ribbon,
    visit,
    km,
    landmark,
  };
});
