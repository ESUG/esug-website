// Places the registered companies on the Companies page's map
// (app/data/company-map.js), with the same Mercator projection the map was
// drawn in (scripts/generate-company-map.mjs).

// Dots closer together than this, in map units, become one dot: two
// companies in the same city would otherwise hide each other.
const MERGE_DISTANCE = 12;

// Where a location ({ lat, lon } in degrees) is on the map, in map units.
export function mapPosition({ lat, lon }, map) {
  const lambda = (lon * Math.PI) / 180;
  const phi = (lat * Math.PI) / 180;

  return {
    x: map.translate[0] + map.scale * lambda,
    y: map.translate[1] - map.scale * Math.log(Math.tan(Math.PI / 4 + phi / 2)),
  };
}

// The companies with a location, as dots on the map ({ x, y, companies }) and
// as a list of those outside its area (`elsewhere`). Companies without a
// location are on neither.
export default function companyMapDots(companies, map) {
  const dots = [];
  const elsewhere = [];

  for (const company of companies) {
    if (!company.location) {
      continue;
    }

    const { x, y } = mapPosition(company.location, map);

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
    dots: dots.map((dot) => ({ ...dot, label: dot.companies.map((company) => company.name).join(', ') })),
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
