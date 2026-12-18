# Decision log

Decisions about what the app does and does not include, and why. Newest
entries go at the top.

## 2026-12-18: The native apps read their live data from new.esug.org, not from CloudFront

**Context:** The iPhone app did not show a company logo added to ApptiveGrid that day: it could not read the live list.
CloudFront, with its managed SimpleCORS policy, leaves `Access-Control-Allow-Origin` out of its answer to any request
with a `Priority` header. iOS sends that header, so it refuses the answer and the app silently keeps its bundled copy.
This affects the conference program too. The OVHcloud copy of the site always sends the CORS header.

**Decision:** The native apps read the companies list and the data folder from `https://new.esug.org/`. The address is
built into the app, so it has to stay up for as long as those app versions are in use.

**Reason:** It is a one-line change that was tested to work in Apple's web engine, with no change to the AWS
infrastructure. App versions built earlier still read from CloudFront and stay affected on iOS.

## 2026-12-18: The Companies page's map shows the world, with every company on it

**Context:** The map of Europe (2026-12-15) left out Base.golf in Argentina and the 9 of 21 companies without a
location in the grid, among them companies in Cape Town and, presumably, Bogotá.

**Decision:** A world map replaces the map of Europe. Companies close together share a dot with their number in it;
tapping it lists them below the map, and tapping a name scrolls to the company's card. The 9 companies without a location
in the grid get a city-level one from `app/data/company-locations.js`, taken from the addresses on their own websites,
except mutabiT's (Bogotá), which is assumed. A location in the grid always wins. Companies that still can't be placed are
named below the map. The map remains a bundled outline from Natural Earth data. This replaces the map area and the
tapping behaviour of the 2026-12-15 decision.

**Reason:** The page lists companies worldwide, so its map should show all of them. The cost is that the companies from
Paris to Vienna share one dot (15 at the time of writing), which the list below the map makes up for.

## 2026-12-15: The Companies page has a bundled map of Europe with the company locations

**Context:** The grid gives a location for 12 of the 21 companies: 11 in Europe, from Mallorca to Oslo, and Base.golf in
Argentina. The 2026-12-14 decision left out a map.

**Decision:** Above the list, a map of Europe shows a dot for each company with a location; tapping a dot scrolls to
the company's card and highlights it briefly. Companies in the same city share one dot. Companies located outside the
map are named below it ("Not on this map: Base.golf."). The map is an outline drawn from Natural Earth data and bundled
in the app, with no map library, map tiles or third-party map server. This replaces the map part of the 2026-12-14
decision.

**Reason:** The map works offline like the rest of the page, adds about 18 KB (compressed) to the app and keeps the App
Store answer at "Data Not Collected". A Europe map keeps the European companies apart; a world map would crowd them
into a corner for the sake of one company. An interactive map (zoom, streets) would need a third-party tile server.

## 2026-12-15: Company logos come from ApptiveGrid only, and are not bundled for offline use

**Context:** The Companies page did not show logos (see 2026-12-14). The grid gives a small thumbnail (at most 256x64)
for 14 of the 21 companies, hosted by ApptiveGrid.

**Decision:** Each company's small thumbnail is shown on the left of its details, in a 96x48 box. The logos are not
bundled in the app: offline, or for a company without a logo, the box stays empty (no initial or other placeholder), so
the details still line up. This replaces the logo part of the 2026-12-14 decision.

**Reason:** Logos make the list easier to scan. Keeping them in ApptiveGrid only means companies manage their own logo
and the app needs no new release when one changes.

## 2026-12-14: The Companies page reads its list from ApptiveGrid, without logos, sponsors or a map

**Context:** The registered companies were a snapshot of ESUG's ApptiveGrid "Companies" grid, so new submissions only
showed up after a code change. The grid's API also gives each company's Smalltalk dialects, logo, location, sponsor flag
and date added.

**Decision:** The page reads the grid each time it is visited and keeps a bundled snapshot for offline use. It shows
each company's dialects. It does not show logos, the sponsor flag, a map of locations or the date added.

**Reason:** Companies registering through the "New Company" form should appear without a new release. Logos are images
hosted elsewhere that would be missing offline, and 7 of the 21 companies have none; only 12 have a location, and none
has a country; the sponsor flag is set for two companies and its meaning on this page is unclear.

## 2026-12-06: IWST papers are included in the Presentation Archive search

**Context:** The Presentation Archive search listed only main-conference talks (see 2026-12-03), so the 168 papers of the
IWST programs of 2009-2012, 2014-2019, 2024 and 2025 could not be found by title or speaker.

**Decision:** The search includes every IWST paper, marked "IWST <year>" instead of "ESUG <year>". Two checkboxes below
the search box, ESUG (checked by default) and IWST (unchecked by default), pick which of the two the search lists;
typing "iwst" in the search box does not find IWST papers. The 80 papers with a talk page (2015-2019) link to it; the
others are listed without a link, like main-conference talks without a talk page. IWST 2014 has no date per paper, so
those papers show only their session time.

**Reason:** IWST is held alongside the ESUG conference, and its papers are presentations people look for as well. This
replaces the part of the 2026-12-03 decision that kept IWST papers out of the search.

## 2026-12-03: IWST papers get talk pages, but stay out of the Presentation Archive search

**Context:** IWST programs listed each paper with at most one link (its video or its slides), although many papers also
have a published paper, a SlideShare deck and archived slides.

**Decision:** Each IWST paper gets a talk page that links its paper, slides and video, starting with 2015-2019. The talk
page says "IWST <year>" instead of "ESUG <year>". IWST papers are not included in the Presentation Archive search, which
keeps listing the main conference talks only.

**Reason:** A talk page has room for every link. The search is for ESUG conference presentations.

## 2026-12-02: Archives of 2001-2003 come from the Wayback Machine

**Context:** The esug.org Pier export has no program for ESUG 2001 (Essen), 2002 (Douai) and 2003 (Bled). The Internet
Archive's Wayback Machine has the old static esug.org pages for 2001 and 2002, and the ESUG 2003 conference site
(esug2003.esug.org) with its conference wiki. archive.esug.org has the slides of all three years.

**Decision:** These three years get archive pages built from the Wayback Machine captures, with slides and Niall Ross's
reports from archive.esug.org. The six papers of the 2003 academic track exist only on esug2003.esug.org, so their links
point to the Wayback Machine's copies rather than to an esug.org page.

**Reason:** These captures are the only surviving programs for these years.

## 2026-11-27: Archives of conferences before 2015 come from the esug.org Pier export

**Context:** The old esug.org was a Pier wiki. An export of it (pages, wiki source, uploaded files and edit history,
extracted from `esug.image`) has a page tree for every conference from 1993 to 2014, in a different format for almost
every year.

**Decision:** Archive pages for conferences before 2015 are built from that export, in the same `<year>.json` format as
2015 onward, with archive.esug.org, Niall Ross's reports and the ESUG YouTube video descriptions filling gaps (see
app/data/archive/SOURCES.md). The export has no program for 2001 to 2003; their archives come from the old static esug.org
pages and the ESUG 2003 conference site, as captured by the Internet Archive's Wayback Machine (see the 2026-12-02 entry
below). Their logos (or year tiles) on the Past Conferences page link to them, and every archived conference has a tile in the
home page's Conference Archives section. Every archived conference has its own AI-generated hero image (see CREDITS.md).

**Reason:** The export is the most complete source for these years.

## 2026-11-21: No general SlideShare link on conference pages

**Context:** Each esug.org conference page links to the ESUG SlideShare account's presentations. SlideShare cannot
filter an account's presentations by year, so such a link would show the slides of all years.

**Decision:** Conference pages do not link to the ESUG SlideShare account. Instead, each talk's own SlideShare
presentation is linked from the Presentation section of its talk page.

## 2026-11-21: No city pages for old conferences

**Context:** esug.org has a city page for each past conference, such as
Plovdiv and Gdańsk. A comparison of the app against esug.org listed them as
missing.

**Decision:** The app will not have city pages for old conferences.

## 2026-11-20: No links to esug.org

**Context:** Some links added from esug.org's conference pages, such as Camp
Smalltalk 2025, pointed to pages on esug.org.

**Decision:** The app does not link to pages on esug.org. Content from
esug.org is brought into the app, or the link is left out.

**Reason:** The app is also a website that will replace the current esug.org.

## 2026-11-20: Do not link the logos of ESUG 2014 and older conferences yet

**Context:** On the app's Past Conferences page, the logos of ESUG 2014
(Cambridge) and older conferences are plain images that link nowhere. esug.org
has a page for some of these years, such as `conf2014.html`.

**Decision:** These logos will not be linked for now.

**Reason:** We expect material from Marcus for these older conferences, so the
links will wait until that material is in.

## 2026-11-20: Leave out the "ESUG conferences across Europe 1993–2027" video

**Context:** The Conferences page on esug.org embeds a video,
[ESUG_conferences_across_Europe_1993_2027.mp4](https://archive.esug.org/Logos+Graphics/ESUG_conferences_across_Europe_1993_2027.mp4),
below its list of past conferences. A comparison of the app against esug.org
listed it as missing from the app's Past Conferences page.

**Decision:** The video will not be added to the app.

**Reason:** It was promotional material for announcing ESUG 2027 in Brussels,
not part of the conference archive.
