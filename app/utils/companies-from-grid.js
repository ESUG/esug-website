// Turns the entities of ESUG's ApptiveGrid "Companies" grid into the list the
// Companies page shows: [{ name, url, dialects, logo, location }], sorted by
// name. The grid
// is filled in by the companies themselves through the "New Company" form,
// so its values are checked rather than trusted:
//
// - only entries marked "Added to Website" are listed;
// - names are trimmed (the grid has trailing spaces);
// - a URL is kept only if it is http(s), with the scheme in lower case (the
//   grid has "HTTPS://..."), so the page never links to anything else;
// - only known dialect names are kept, since the dialect field also holds
//   free text such as "We can not make this public";
// - logo is the URL of the first logo's small thumbnail (at most 256x64,
//   hosted by ApptiveGrid), if it is http(s), else null;
// - location is { lat, lon } in degrees, rounded to 4 decimals (about 10 m),
//   if both are numbers in range, else null.
//
// Returns null when there is nothing usable, so the caller keeps the list it
// already shows (app/services/remote-content.js).

export const PUBLISHED_STATUS = 'Added to Website';

export const KNOWN_DIALECTS = [
  'Cuis',
  'Dolphin',
  'GemStone',
  'GNU Smalltalk',
  'ObjectStudio',
  'Pharo',
  'Smalltalk/X',
  'Squeak',
  'VA Smalltalk',
  'VAST',
  'VisualWorks',
];

export default function companiesFromGrid(items) {
  if (!Array.isArray(items)) {
    return null;
  }

  const companies = items
    .filter((item) => item?.status === PUBLISHED_STATUS && typeof item.company_name === 'string')
    .map((item) => ({
      name: item.company_name.trim(),
      url: webUrl(item.url),
      dialects: Array.isArray(item.smalltalk_dialect)
        ? item.smalltalk_dialect.filter((dialect) => KNOWN_DIALECTS.includes(dialect))
        : [],
      logo: webUrl(Array.isArray(item.logo) ? item.logo[0]?.smallThumbnail : null),
      location: validLocation(item.location),
    }))
    .filter((company) => company.name !== '')
    .sort((a, b) => a.name.localeCompare(b.name, 'en', { sensitivity: 'base' }));

  return companies.length > 0 ? companies : null;
}

function webUrl(url) {
  if (typeof url !== 'string') {
    return null;
  }
  const trimmed = url.trim();
  return /^https?:\/\/\S+$/i.test(trimmed) ? trimmed.replace(/^https?/i, (scheme) => scheme.toLowerCase()) : null;
}

function validLocation(location) {
  const lat = location?.lat;
  const lon = location?.lon;
  const isDegrees = (value, limit) => Number.isFinite(value) && Math.abs(value) <= limit;

  return isDegrees(lat, 90) && isDegrees(lon, 180) ? { lat: round4(lat), lon: round4(lon) } : null;
}

function round4(value) {
  return Math.round(value * 10000) / 10000;
}
