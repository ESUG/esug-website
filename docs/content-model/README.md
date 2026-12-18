# Content model (draft)

Status: **draft for discussion**. Nothing in the app reads these files yet.

The goal is to put all edition-specific content (texts, dates, prices, images,
tiles) into data files that the app can load from CloudFront. Then:

- content changes need no App Store or Google Play release;
- moving from ESUG 2027 to ESUG 2028 needs no code change;
- every edition keeps its tiles and pages, readable after the conference.

## Files

```
public/data/
  editions.json                    index: current edition + all editions, newest first
  editions/<year>/
    edition.json                   conference definition: milestones, events, tiles
    pages/<page>.json              one file per tile page (venue, city, registration, ...)
    pages/overview.json            optional: archive page of this edition
    program.json, program-preview.json, talks.json, awards.json,
    committee.json, sponsors.json  structured data, rendered by existing components
    images/                        edition-specific images (venue, city, travel, ...)
```

All files are validated against `schema/content.schema.json`:

| File                           | Schema definition       |
| ------------------------------ | ----------------------- |
| `editions.json`                | `#/$defs/editionsIndex` |
| `editions/<year>/edition.json` | `#/$defs/edition`       |
| `editions/<year>/pages/*.json` | `#/$defs/page`          |

`examples/` has a full `edition.json` for 2027 and the pages venue,
registration, accommodation, practical-information, award, program and
overview. These are converted from the current templates, with the text
unchanged.

## Edition, milestones and time

`edition.json` defines named **milestones**: absolute instants with an
explicit UTC offset, a label, and an optional `tentative` flag for dates that
are still placeholders.

- **Comparisons** are between absolute instants, so they don't depend on the
  phone's time zone.
- **Formatting** uses the edition's `timeZone`, so a deadline reads
  "1 April 2027" everywhere.
- **Daylight saving:** watch the offsets around the change. In 2027 Belgium
  switches to CEST (+02:00) on 28 March, so the March 14 deadline is +01:00.
- **`conferenceEnds`** is the one milestone the app knows by name. After it,
  every page of the edition shows an archive banner ("ESUG 2027 took place in
  Brussels, 6-9 July 2027"), and the edition is listed under Conference
  Archives once a newer edition is `current`.

Anything else that refers to time names a milestone id. An ISO date-time
works too for one-off cases.

### Milestones in the 2027 example

These are taken from the current templates. The ones marked tentative are
derived from the tiles' "February 2027", "March 2027" and "June 2027" badges,
and still need real dates:

| Milestone                                         | Date                             | Tentative |
| ------------------------------------------------- | -------------------------------- | --------- |
| cfpOpens                                          | 1 Feb 2027                       | ✔         |
| registrationOpens                                 | 1 Mar 2027                       | ✔         |
| iwstAbstractDeadline                              | 14 Mar 2027                      |           |
| earlyBirdEnds                                     | 1 Apr 2027                       |           |
| cfpCloses                                         | 1 May 2027                       |           |
| isloopRegistrationCloses, studentVolunteersCloses | 15 May 2027                      |           |
| iwstPaperDeadline                                 | 16 May 2027                      |           |
| programPublished, awardsOpens, showcaseOpens      | 1 Jun 2027                       | ✔         |
| lunchMenuPublished                                | 22 Jun 2027 ("two weeks before") | ✔         |
| awardsSubmissionCloses, showcaseSubmissionCloses  | 2 Jul 2027                       |           |
| isloopStarts                                      | 3 Jul 2027                       |           |
| conferenceStarts / conferenceEnds                 | 6 Jul 09:00 / 9 Jul 18:00        |           |

## Tiles

A tile is its base fields plus optional `states`. The app starts from the base
tile and applies, in order, every state whose `from` has passed. Example,
registration:

```json
{
  "id": "registration",
  "active": false,
  "badge": "March 2027",
  "date": "Early registration deadline: {{date:earlyBirdEnds}}",
  "states": [
    { "from": "registrationOpens", "active": true },
    { "from": "earlyBirdEnds", "date": "Late registration" },
    { "from": "conferenceEnds", "date": "Registration closed" }
  ]
}
```

- **Manual activation:** `active: false` with no state is still possible, for
  sections that wait for content rather than a date (accommodation and isLoop
  today).
- **Hiding:** `hideFrom` drops a tile, e.g. Student Volunteers from the
  archive.
- **Author preview:** shift-click or 5 taps on an inactive tile still opens
  its page early.

A tile opens `page` at `/edition/<year>/<page>`. The current edition keeps the
short routes (`/venue`, `/registration`, ...) as aliases. Archive tiles
therefore open that year's frozen page, not the current edition's page.
`route` is the escape hatch for a page that stays code-backed.

## Pages and blocks

A page is a title, an optional hero image (default: the image of the tile
that links to it), and a list of blocks. Every block may have `showFrom`
and/or `showUntil`. This one mechanism covers "not open yet" notices,
Register buttons, preview vs. real program, and archive-only content.

| Block                                                 | Replaces in current templates                                                                 |
| ----------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| `markdown`                                            | paragraphs, `##`/`###` headings, lists, bold, links                                           |
| `notice`                                              | `.page-notice`                                                                                |
| `section` (`variant`)                                 | `.hotel`, `.hotel-booking.hotel-important`                                                    |
| `stats`                                               | `.city-stat-grid` + `.city-stat-note`                                                         |
| `cards` (`tiers`, `prizes`, `single`)                 | `.registration-tiers`, `.award-prizes`, submission boxes on award/showcase/student-volunteers |
| `table`                                               | `.hotel-rates`                                                                                |
| `figure`                                              | `.hotel-map`                                                                                  |
| `menu`                                                | `.lunch-menu`                                                                                 |
| `events`                                              | `.venue-room-list`, built from `edition.events`                                               |
| `important-dates`                                     | new: list of milestones with labels                                                           |
| `program`, `talks`, `awards`, `committee`, `sponsors` | existing components, fed from a JSON file in the edition folder                               |
| `tiles`                                               | the edition's tiles, used on the archive overview page                                        |

### Rich text

Markdown (CommonMark) rendered with a small library, e.g. `marked`, sanitised
with DOMPurify.

- **Headings:** `##` and `###` get the existing `page-section-heading` and
  `page-subsection-heading` classes.
- **External links** get `talk-link`, `target="_blank"` and
  `rel="noopener noreferrer"`. `mailto:` links stay as they are.
- **In-app links:** `app:<route>` links, such as `[program](app:program)`,
  navigate inside the app.
- **Date tokens:** `{{date:<milestone>}}` renders "1 April 2027" and
  `{{dayMonth:<milestone>}}` renders "1 April", so a deadline is defined once.

## Compatibility rules

Old app versions will read new content, so:

1. **`schemaVersion`** is bumped only for changes that older apps cannot read.
   An app ignores files with a higher version and keeps its last good copy.
2. **`minAppVersion`** in `editions.json`: an app below it keeps its cached
   content and shows a gentle "please update" notice.
3. **Unknown block types are skipped** by the app, and the schema allows them
   too. CI is stricter: it rejects block types the current app doesn't render,
   to catch typos.
4. **New fields are optional.** Required fields are never added without a
   `schemaVersion` bump.

## Delivery

1. The build copies `public/data/` into `dist/`, so a snapshot of everything
   ships in the app and works offline from first launch.
2. A build step generates `data/manifest.json` with a hash per file. It is not
   edited by hand.
3. When the app launches or resumes, it fetches the manifest from CloudFront
   and downloads the changed files, images included. It validates them and
   stores them with Capacitor Filesystem. Precedence: cached → bundled.
4. CloudFront setup:
   - a CORS policy for `https://localhost` (iOS) and `http://localhost`
     (Android);
   - a short `Cache-Control` on `data/manifest.json`;
   - long caching on the content files, which is safe because they are hashed.

## ESUG 2028

1. Create `editions/2028/` with `edition.json`, pages and images. Most pages
   start as copies of the 2027 ones.
2. In `editions.json`, add 2028 and set `current: 2028`.
3. Commit and push. 2027 now appears under Conference Archives with all its
   tiles and pages.

## Existing archive years (2015-2026)

Each `public/data/archive/<year>.json` is split into
`editions/<year>/edition.json` (summary, no tiles) plus `program.json`,
`talks.json` and `awards.json`. Their archive page is the default overview
(program + awards), so they look exactly as they do now. `archive/index.js`
is replaced by `editions.json`.

## Open questions

- Real dates for the tentative milestones.
- Should travel information stay visible in the archive? The draft hides
  travel and campus rules on the venue page after `conferenceEnds`.
- Is a `stats`-style block enough for the city page, or does the city page
  need anything richer, such as a photo gallery?
- Shared ESUG pages (About ESUG, Code of Conduct, Membership) are not tied to
  an edition. They could use the same page format under `data/pages/`.
