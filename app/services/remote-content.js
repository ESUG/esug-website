import Service, { service } from '@ember/service';
import { tracked } from '@glimmer/tracking';
import { Capacitor } from '@capacitor/core';
import { waitForPromise } from '@ember/test-waiters';
import config from 'esug-2027-app/config/environment';
import program2027Preview from '../data/program-2027-preview';
import { currentCompanies } from '../data/companies';
import companiesFromGrid from '../utils/companies-from-grid';

// Content that can change after the app is in the stores, such as the
// conference program, published at the end of May. Each item is read from
// the website's data folder (public/data/ in this repository, deployed with
// the site). Until a copy has been read -- or when the file isn't there, is
// not valid, or the device is offline -- the copy bundled in the app is
// shown.
//
// The web build reads its own origin's data folder. The native apps read the
// hosted website's, because their own copy of public/ is frozen at build time.
// That is the copy on OVHcloud, not the one on CloudFront: CloudFront leaves
// the CORS header out of its answer to a request with a Priority header, which
// iOS sends, so the iOS app can't read anything from it (DECISIONS.md,
// 2026-12-18).
const SITE_URL = Capacitor.isNativePlatform() ? 'https://new.esug.org/' : config.rootURL;
const BASE_URL = `${SITE_URL}data/`;

// The list of companies using Smalltalk is ESUG's ApptiveGrid "Companies"
// grid (the one esug.org/companies.html embeds). ApptiveGrid sends no CORS
// headers, so neither the website nor the native apps may read it from
// app.apptivegrid.de directly. The website passes this one path on to
// ApptiveGrid and adds the headers (hosting/ovh/apptivegrid-companies.php, and
// infra/cloudfront.tf on AWS); the dev server does the same (vite.config.mjs).
export const COMPANIES_GRID_PATH =
  'api/a/6229d48b322a681a3a99ce35/6b1fb6cee353f36f9179baa9/BDOmRVrRfuAzfyGa0wk2MzubjFOjUzUblB0RZ0cU3clqVrSlMSh/grids/Cu4ouEgVOLM/entities';
const COMPANIES_URL = `${SITE_URL}${COMPANIES_GRID_PATH}?layout=key&pageSize=300&pageIndex=1`;

// A slow network shouldn't leave a request hanging; the bundled copy is
// already on screen.
const TIMEOUT_MS = 10000;

export default class RemoteContentService extends Service {
  @service store;

  // The ESUG 2027 conference program: public/data/program-2027.json, else
  // app/data/program-2027-preview.js. examples/data/program-2027.json is an
  // example of the file.
  @tracked program2027 = program2027Preview;

  // Whether program2027 came from the website rather than the app bundle.
  @tracked program2027IsRemote = false;

  // Companies using Smalltalk: the grid's latest list, else the snapshot
  // bundled in the app (currentCompanies in app/data/companies.js).
  @tracked companies = currentCompanies;

  // Whether companies came from the grid rather than the app bundle.
  @tracked companiesIsRemote = false;

  // Requests under way, by name.
  #requests = new Map();

  // Reads the latest program in the background; the page shows the current
  // one meanwhile and updates when it arrives. Called on every visit to the
  // Conference Program page, so an app left open for days still picks up
  // changes. A request already under way is reused.
  refreshProgram2027() {
    return this.#refresh('program2027', `${BASE_URL}program-2027.json`, (data) => {
      if (isValidProgram(data?.days)) {
        this.program2027 = data.days;
        this.program2027IsRemote = true;
      }
    });
  }

  // Like refreshProgram2027, for the Companies page.
  refreshCompanies() {
    return this.#refresh('companies', COMPANIES_URL, (data) => {
      const companies = companiesFromGrid(data?.items);
      if (companies) {
        this.companies = companies;
        this.companiesIsRemote = true;
      }
    });
  }

  #refresh(name, url, apply) {
    if (!this.#requests.has(name)) {
      this.#requests.set(
        name,
        waitForPromise(
          this.#fetchJSON(url)
            .then(apply)
            .catch(() => {
              // Offline, not published, or not valid: keep what is shown.
            })
            .finally(() => this.#requests.delete(name)),
        ),
      );
    }

    return this.#requests.get(name);
  }

  // Like the archive service (app/services/archive.js), goes through
  // WarpDrive's request manager, which rejects on a non-2xx response and
  // parses the JSON body. CloudFront answers a missing file with index.html
  // (for the router's deep links), so a missing file fails as invalid JSON.
  async #fetchJSON(url) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);

    try {
      const { content } = await this.store.requestManager.request({
        url,
        method: 'GET',
        // Revalidates with the server each time, so a changed file shows up
        // at once instead of after the browser's cache expires.
        cache: 'no-cache',
        signal: controller.signal,
      });

      return content;
    } finally {
      clearTimeout(timer);
    }
  }
}

// The shape program-schedule.gjs needs: days with a label and sessions with
// a time. Anything else is ignored rather than shown half-broken.
function isValidProgram(days) {
  return (
    Array.isArray(days) &&
    days.length > 0 &&
    days.every(
      (day) =>
        typeof day?.label === 'string' &&
        Array.isArray(day.sessions) &&
        day.sessions.every((session) => typeof session?.time === 'string'),
    )
  );
}
