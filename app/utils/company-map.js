// Places the registered companies on the Companies page's map
// (app/data/company-map.js), with the same Mercator projection the map was
// drawn in (scripts/generate-company-map.mjs).

// Dots closer together than this, in map units, become one dot: at world
// scale, companies in neighbouring countries would otherwise hide each other.
const MERGE_DISTANCE = 20;

// Where a location ({ lat, lon } in degrees) is on the map, in map units.
export function mapPosition({ lat, lon }, map) {
  const lambda = (lon * Math.PI) / 180;
  const phi = (lat * Math.PI) / 180;

  return {
    x: map.translate[0] + map.scale * lambda,
    y: map.translate[1] - map.scale * Math.log(Math.tan(Math.PI / 4 + phi / 2)),
  };
}

// The companies as dots on the map ({ x, y, companies, label, count }), where
// count is null for a dot that stands for one company, and as a list of those
// that can't be placed (`elsewhere`): without a location, or outside the map.
// `fallbackLocations` ({ name: { lat, lon } }) places companies that have no
// location of their own.
export default function companyMapDots(companies, map, fallbackLocations = {}) {
  const dots = [];
  const elsewhere = [];

  for (const company of companies) {
    const location = company.location ?? fallbackLocations[company.name];

    if (!location) {
      elsewhere.push(company);
      continue;
    }

    const { x, y } = mapPosition(location, map);

    if (x < 0 || x > map.width || y < 0 || y > map.height) {
      elsewhere.push(company);
      continue;
    }

    const near = dots.find((dot) => Math.hypot(dot.x - x, dot.y - y) < MERGE_DISTANCE);

    if (near) {
      near.companies.push(company);
    } else {
      dots.push({ x, y, companies: [company] });
    }
  }

  return {
    dots: dots.map((dot) => ({
      ...dot,
      label: dot.companies.map((company) => company.name).join(', '),
      count: dot.companies.length > 1 ? dot.companies.length : null,
    })),
    elsewhere,
  };
}

// The id of a company's card on the Companies page, which a dot scrolls to.
export function companyCardId(name) {
  const slug = name
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

  return `company-${slug}`;
}
