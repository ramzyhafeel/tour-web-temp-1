import { getDestination } from './destinations';

// A repeating stop is a second day in the same place. The final day includes departure.
const days = {
  welcome: [
    'negombo',
    'Arrive by the lagoon',
    'Settle in after your flight with a short transfer to Negombo. Walk along the beach and find a seafood supper near the lagoon.',
  ],
  caves: [
    'dambulla',
    'Into the Cultural Triangle',
    'Travel inland and climb to the Dambulla cave temples. Follow the painted ceilings from one shrine to the next before settling nearby.',
  ],
  rock: [
    'sigiriya',
    'Lion Rock and the gardens',
    'Follow the water gardens to the foot of Sigiriya. Climb past the lion paws for a wide view of the plains, then spend the afternoon at leisure.',
  ],
  rockDrive: [
    'sigiriya',
    'From coast to citadel',
    'Leave the coast after breakfast for Sigiriya. Explore the formal gardens and climb the rock when the afternoon cools.',
  ],
  temple: [
    'kandy',
    'A lakeside evening',
    'Drive towards Kandy through spice country. Walk the shore of the lake to the Temple of the Tooth and browse the flower stalls.',
  ],
  gardens: [
    'kandy',
    'A day in the gardens',
    'Spend the morning under the giant trees at Peradeniya, then seek out Kandy’s market stalls for fruit and spices.',
  ],
  tea: [
    'nuwara-eliya',
    'Up through tea country',
    'Follow the winding road into the highlands. Stop for a tea tasting and finish with a stroll beside Lake Gregory.',
  ],
  rail: [
    'ella',
    'Ride into the hills',
    'Take the hill country railway towards Ella if seats and schedules allow. A road journey with viewpoints is an alternative.',
  ],
  walk: [
    'ella',
    'The bridge and the ridge',
    'Set out for Little Adam’s Peak and look across Ella Gap. Later, watch for trains from a viewpoint above the Nine Arch Bridge.',
  ],
  park: [
    'yala',
    'From hills to the plains',
    'Set out early for the dry country around Yala, stopping for lunch along the way. Request an afternoon jeep drive to look for wildlife near the lagoons.',
  ],
  drive: [
    'yala',
    'At the waterholes',
    'Spend the cool of the morning in a safari jeep. Linger near the waterholes for birds and deer and return to the lodge for a quiet afternoon.',
  ],
  palm: [
    'mirissa',
    'Down to the ocean',
    'Continue along the southern coast to Mirissa. Settle by the bay and take the path to Coconut Tree Hill near sunset.',
  ],
  sea: [
    'mirissa',
    'A day on the sand',
    'Leave the morning open for the beach. Visit nearby Weligama for a surf lesson or stay in Mirissa for a long lunch beside the bay.',
  ],
  fort: [
    'galle',
    'Inside the fort',
    'Make your way to Galle on the southern coast. Walk from the clock tower to the lighthouse and spend the afternoon among the cafés and galleries inside the walls.',
  ],
  river: [
    'bentota',
    'River to sea',
    'Travel to Bentota and explore the mangrove channels by boat. End the day on the broad beach beside the river mouth.',
  ],
  rest: [
    'bentota',
    'Time together',
    'Keep a whole day free for a slow breakfast, a garden visit or a sunset walk from your hotel.',
  ],
  city: [
    'anuradhapura',
    'The sacred city',
    'Head north to Anuradhapura for a walk among white stupas and ancient monastery walls. Pause under the trees near the sacred precinct.',
  ],
  cycle: [
    'polonnaruwa',
    'Kings and stone carvings',
    'Explore the palace quarter and the stone Buddhas at Gal Vihara by bicycle or car. Return towards Sigiriya after lunch.',
  ],
  wild: [
    'sigiriya',
    'Elephant country',
    'Ask about a jeep drive in the Minneriya area. The choice of park depends on local conditions and the movement of the herds.',
  ],
  retreat: [
    'kandy',
    'A slower rhythm',
    'Arrive in the green hills around Kandy. Set aside the afternoon to discuss your preferences with your retreat host.',
  ],
  yoga: [
    'kandy',
    'Space to unwind',
    'Choose a gentle morning movement session or a quiet garden walk. Leave the rest of the day open for your chosen retreat programme.',
  ],
  spa: [
    'bentota',
    'A coastal retreat',
    'Continue to the coast for a stay by the sea. Ask about available spa appointments before settling in for the evening.',
  ],
  west: [
    'colombo',
    'A last evening in Colombo',
    'Travel towards Colombo, pausing for lunch on the way. Walk through the Fort district and finish at Galle Face Green.',
  ],
  home: [
    'negombo',
    'Homeward journey',
    'Arrange a transfer to Bandaranaike International Airport for your flight. Confirm the pickup time against your final overnight stop.',
  ],
};
const routes = [
  [
    3,
    'A taste of the west coast',
    'shore',
    'Pair a gentle arrival in Negombo with Colombo’s markets and seafront on a short Sri Lanka stopover.',
    'welcome west home',
  ],
  [
    4,
    'Rock & cave temples',
    'dambulla',
    'Spend four days exploring Dambulla’s painted caves and the royal gardens of Sigiriya from a central base.',
    'welcome caves rock home',
  ],
  [
    5,
    'The highland railway',
    'ella',
    'Take the slow route from Kandy through tea country towards Ella, with time for a final evening in Colombo.',
    'welcome temple rail west home',
  ],
  [
    6,
    'Kingdoms of the hills',
    'kandy',
    'Trace a path from the caves of Dambulla to Kandy’s lakeside shrines and the hillside estates of Nuwara Eliya.',
    'welcome caves rock temple tea home',
  ],
  [
    7,
    'The classic island route',
    'sigiriya',
    'Combine Lion Rock, Kandy and a highland rail journey with a day to explore Ella and an evening in Galle.',
    'welcome rockDrive temple rail walk fort home',
  ],
  [
    8,
    'Tea trails to the ocean',
    'train',
    'Ride into the tea hills and stretch your legs in Ella before slowing down beside the sand at Mirissa.',
    'welcome temple tea rail walk palm fort home',
  ],
  [
    9,
    'Ancient cities & wild places',
    'elephants',
    'Explore the ruins of two royal capitals and look for elephants around the Cultural Triangle before heading into the hills.',
    'welcome city cycle rock wild temple rail west home',
  ],
  [
    10,
    'Hills, safari & sea',
    'coast',
    'Follow a ten-day arc from Sigiriya through the highlands to Yala’s lagoons, Mirissa and the streets of Galle Fort.',
    'welcome rockDrive temple tea rail park drive palm fort home',
  ],
  [
    14,
    'The grand island journey',
    'hills',
    'Give Sri Lanka two weeks, with time to explore ancient cities, take a mountain walk and spend a full day beside the Indian Ocean.',
    'welcome city cycle rock temple tea rail walk park drive palm sea fort home',
  ],
  [
    'cultural-sri-lanka',
    'Sacred cities of Ceylon',
    'temple',
    'A six-day cultural tour linking Anuradhapura, Polonnaruwa and Sigiriya with the living temple traditions of Kandy.',
    'welcome city cycle rock temple home',
  ],
  [
    'ayurveda-wellness',
    'Ayurveda & quiet shores',
    'wellness',
    'Shape a week of quiet mornings and optional retreat sessions in the hills near Kandy and on the coast at Bentota.',
    'welcome retreat yoga gardens spa rest home',
  ],
  [
    'wild-sri-lanka',
    'Wild Sri Lanka',
    'yala',
    'Plan a Sri Lanka wildlife tour with room for elephant country, highland scenery and two days around Yala National Park.',
    'welcome rockDrive wild temple park drive home',
  ],
  [
    'beach-escape',
    'South coast escape',
    'mirissa',
    'Base yourself by the water for five days of palm-fringed bays, surf breaks and an afternoon on the ramparts of Galle.',
    'welcome palm sea fort home',
  ],
  [
    'honeymoon-sri-lanka',
    'A honeymoon for two',
    'dusk',
    'A private Sri Lanka honeymoon itinerary with a hill country train ride, time in Ella and two nights by the sea.',
    'welcome temple tea rail walk river rest home',
  ],
  [
    'family-adventure',
    'Family island adventure',
    'herd',
    'Build a Sri Lanka family holiday around elephants, botanical gardens and beach days, with breaks between longer drives.',
    'welcome rockDrive wild temple gardens river rest home',
  ],
  [
    'sri-lanka-highlights',
    'Island highlights',
    'galle',
    'Discover Sri Lanka’s contrasts with ancient cave paintings, a mountain train, a safari drive and a coastal fort in ten days.',
    'welcome caves rock temple rail walk park palm fort home',
  ],
];
export const packages = routes.map(([id, name, image, description, plan]) => {
  const itinerary = plan.split(' ').map((key) => {
    const [place, title, detail] = days[key];
    return { place: getDestination(place), title, detail };
  });
  return {
    slug: typeof id === 'number' ? id + '-day-sri-lanka' : id,
    name,
    image,
    description,
    itinerary,
    days: itinerary.length,
    destinations: [...new Set(itinerary.slice(0, -1).map((day) => day.place))],
  };
});
export const getPackage = (slug) => packages.find((p) => p.slug === slug);
export const durationFilters = [...new Set(packages.map((p) => p.days))].sort((a, b) => a - b);
