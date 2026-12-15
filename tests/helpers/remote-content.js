import { COMPANIES_GRID_PATH } from 'esug-2027-app/services/remote-content';

// Makes the website's data folder answer requests for `file` (e.g.
// 'program-2027.json') with `result`: a function returning the file's
// content, or throwing for a failed request (offline, not published). Other
// requests, such as the archive's, go through as usual. Call it before the
// first visit() (see app/services/remote-content.js).
export function stubWebsiteFile(owner, file, result) {
  stubRequests(owner, (url) => url.endsWith(`/data/${file}`), result);
}

// Like stubWebsiteFile, for ESUG's ApptiveGrid "Companies" grid: `result`
// returns the grid's answer ({ items: [...] }) or throws.
export function stubCompaniesGrid(owner, result) {
  stubRequests(owner, (url) => url.includes(`/${COMPANIES_GRID_PATH}?`), result);
}

function stubRequests(owner, matches, result) {
  const requestManager = owner.lookup('service:store').requestManager;
  const request = requestManager.request.bind(requestManager);

  requestManager.request = (options) => {
    if (matches(options.url)) {
      return Promise.resolve().then(() => ({ content: result() }));
    }
    return request(options);
  };
}

// The website can't be reached, so the app shows its bundled copy.
export function stubWebsiteOffline(owner, file) {
  stubWebsiteFile(owner, file, () => {
    throw new TypeError('Failed to fetch');
  });
}
