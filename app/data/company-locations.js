// Locations for the registered companies that gave none in ESUG's ApptiveGrid
// "Companies" grid, so the Companies page's map can show them too. A location
// in the grid always wins over the one here.
//
// They are the centres of the cities in the addresses on the companies' own
// websites (18 December 2026), so they are accurate to the city only. The keys
// are the company names as the grid has them.

export default {
  'adesso insurance solutions GmbH': { lat: 51.5136, lon: 7.4653 }, // Dortmund
  Agistral: { lat: 46.2044, lon: 6.1432 }, // Geneva
  'Berger-Levrault': { lat: 48.8397, lon: 2.2399 }, // Boulogne-Billancourt
  'Inspired.org': { lat: -33.9249, lon: 18.4241 }, // Cape Town
  MetaCase: { lat: 62.2426, lon: 25.7473 }, // Jyväskylä
  // Its website gives no address; Bogotá is assumed from the Bogotá
  // hackerspace it says it supports.
  mutabiT: { lat: 4.711, lon: -74.0721 },
  Orderflow: { lat: 50.9087, lon: 4.6706 }, // Herent
  'Projector Software GmbH': { lat: 48.5216, lon: 9.0576 }, // Tübingen
  'Spesenfuchs GmbH': { lat: 48.0333, lon: 7.5833 }, // Breisach am Rhein
};
