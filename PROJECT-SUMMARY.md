# ESUG 2027 App — Project Summary

Ember.js app (with Capacitor for iOS/Android) for the ESUG 2027 conference. Built iteratively in Cowork sessions. This file summarizes work completed so far, for context in a new chat.

## Stack & scaffolding

- Ember.js app, `webDir: dist`, Capacitor wraps it for iOS/Android (`org.esug.app2027`, "ESUG 2027").
- Build/lint verification pipeline used after every change:
  ```
  rm -rf /tmp/esug-verify
  rsync -a --exclude 'node_modules' --exclude 'dist' --exclude 'ios' --exclude 'android' --exclude '.git' <project>/ /tmp/esug-verify/
  cd /tmp/esug-verify
  # strip @capacitor/assets from devDependencies (not needed for build/lint)
  npm install --silent
  npx prettier --check <changed files>   # --write + manually reapply if it reformats
  npm run build
  npm run lint
  ```

## Home page

- `home-tiles` data module + `HomeTile` component + home template, styled.
- Tiles for Venue, City, Travel, CFP, Workshop, Award, Showcase, Registration — each with a sourced background image in `public/images/tiles`.

## App icon

- Flattened ESUG logo → iOS AppIcon asset set generated, wired into `resources/` with a package.json script for future regeneration.

## Conference program data (2022–2026)

For each year, fetched the agenda/PDFs/talk listings and built:

- `app/data/program-YYYY.js` — schedule structure
- `app/data/talks-YYYY.js` — talk details (title, abstract, bio, room, etc.)
- `esugYYYY-program` route + template wired to real schedule data
- `CREDITS.md` updated per year
- Verified build/lint each time

2026 also got `presentationUrl` fields matched from a slides spreadsheet, with a "Presentation" section added to the talk page.

2025 talks additionally got full abstracts/bios.

## Talk videos (YouTube)

For 2025, 2024, 2023, and 2022, the user uploaded playlist HTML pages (`yt-lockup-view-model` entries). Parsed with BeautifulSoup + regex to extract video IDs and playlist order, matched them to talks in `talks-YYYY.js` (mostly positional, with title cross-checks, especially for 2022 where order didn't match schedule), and added a `videoId` field to each matched talk.

- 2025: 35/37 matched (missing: `107-palu-druid`, `212-cipr-code-in-the-corridor`)
- 2024: 39/39 matched
- 2023: 37/39 matched (missing: `107-bitt-agile-dials`, `303-denk-opal-compiler-and-blocks`)
- 2022: 29/30 matched (missing: `303-labs-moose-modular-analyses`)
- 2026: not started — videos not yet available.

### Video embedding + iOS Error 153

Added a "Video" section to `app/templates/talk.gjs`: inline YouTube iframe embed by default. On iOS, the embed failed with "Error 153" — root cause: Capacitor's WKWebView serves local content via `WKURLSchemeHandler`, not real HTTP, which breaks YouTube's embed referer/identity checks. Tried several fixes (JS proxy page, static per-video pages, domain swap, `iosScheme: 'https'` in `capacitor.config.js`) — none resolved it, since the issue is architectural, not a config tweak. `allowsInlineMediaPlayback` was investigated and confirmed irrelevant (it's a different iOS setting, already enabled by default by Capacitor, unrelated to Error 153).

**Final resolution (user-chosen)**: keep true inline embed on web (works fine there); on native app, detect via `Capacitor.isNativePlatform()` and instead render a tappable YouTube thumbnail (`img.youtube.com/vi/<id>/hqdefault.jpg`) that links out to `youtube.com/watch?v=<id>` in Safari. Implemented in `talk.gjs` with supporting CSS in `app/styles/app.css`. Verified.

## App Store Connect export compliance

User asked about the France distribution / encryption questionnaire. Added to `ios/App/App/Info.plist`:

```xml
<key>ITSAppUsesNonExemptEncryption</key>
<false/>
```

This lets future submissions skip the encryption questionnaire (app uses no non-exempt encryption beyond standard HTTPS/TLS). Explained the France-specific ANSSI export-control angle vs. standard EAR rules.

## Venue page (`app/templates/venue.gjs`)

Iteratively built up the "Reaching the VUB campus" section through many small user-directed edits. Current structure, in order:

1. Google Maps link paragraph
2. Campus map link paragraph (VUB campus-map page)
3. "Guide to reaching the campus" link paragraph (VUB directions page)
4. **By metro, bus and tram** — STIB/MIVB app links paragraph; metro line 5 paragraph (Pétillon/Hankar/Delta, ~20 min)
5. **By train** — NMBS/SNCB app links paragraph; "ten-minute walk from Etterbeek station" paragraph
6. **By car** — entrance 6 or 8, paid parking, VUB parking-info link ("Enter the VUB campus via entrance 6 or 8...")

Also: the "Rooms" list's IWST 2027 dates were corrected from "6 & 8 July 2027" to "6-8 July 2027" (planning change).

All changes verified with the standard build/lint pipeline; a few required reapplying Prettier's line-wrap reformatting by hand since `/tmp/esug-verify` isn't Read-accessible.

## Presentations search page

Added a home page tile ("Presentation Archive", in the "Past conferences" section, listed first — ahead of the yearly archive tiles) linking to a new `presentations` route: a searchable index of every ESUG presentation across the five archived conferences (2022-2026).

- `app/data/presentations.js` flattens `program-YYYY.js` (2022-2026) into one sorted-by-title array, deriving each presentation's full calendar date from a hardcoded year/day-index -> ISO-date table (sourced from each year's official "book the dates" page — see `CREDITS.md`), since the schedule data only carries day-of-week/day-of-month labels. Breaks/social sessions (no `speaker`) are excluded; sessions with a `speaker` but no `talkId` are included without a link to a talk page.
- `app/components/presentation-search.gjs` — a single search field (originally three separate filters -- title, speaker, year select -- replaced per user request). The query is split into words; a presentation matches if every word is found somewhere across its title, speaker(s), and year combined (each word can come from a different field), via one `.filter()` pass over one combined haystack per presentation so a presentation matching on more than one field never appears twice. Each result shows title (linked to the talk page when one exists) and speaker(s), with "**ESUG <year>** · <date> · <time>" on its own line underneath.
- `app/routes/presentations.js` sets `programScheduleState.lastProgramRoute = 'presentations'` on activate, so a talk reached from search gets a matching back-link and source note (added to `app/templates/talk.gjs`'s `SOURCE_NOTES`).
- The home tile and the page's own hero use `public/images/tiles/presentations.jpg`, an AI-generated image Koen provided (see `CREDITS.md`), resized to match the other tiles (1536x1024 JPEG).
- Verified with the standard build/lint pipeline (see above); also sanity-checked the data module directly with `node` (183 presentations across 5 years, sorted, dates matching known ESUG conference dates).

## iOS keyboard: gray line was a horizontal scrollbar (CSS bug)

On device, tapping the Presentation Archive's search field showed a stray gray horizontal line, plus assorted `RTIInputSystemClient`/`_UIButtonBarButton` console noise (see below).

Two wrong guesses first, both about the native keyboard: (1) assumed the line was the accessory bar itself and hid it via `@capacitor/keyboard`'s `setAccessoryBarVisible(false)` -- wrong, and it also broke keyboard dismissal (no more Done button), so fully reverted (dependency, package.json/lock, and the call in `app/routes/application.js`); (2) assumed it was the QuickType/predictive-text suggestion bar and added `autocorrect="off" autocapitalize="off" spellcheck="false"` to the search input(s) -- these attributes are harmless and were kept, but they weren't the actual fix either, since the line persisted.

**Actual root cause (found by the user directly on device)**: the search input's `font-size` was `0.95rem` (15.2px). iOS Safari/WKWebView auto-zooms the whole page when a focused input's font-size is under 16px, which pushed the page wider than the viewport -- the "gray line" was the resulting horizontal scrollbar, not a keyboard artifact at all. Fixed in `app/styles/app.css` by bumping `.presentation-search-field input, .presentation-search-field select` to `font-size: 1rem` (exactly the 16px no-zoom threshold). This is the only text input in the app; nothing else needed the same fix.

The `_UIButtonBarButton`/`_UIModernBarButton` "Unable to simultaneously satisfy constraints" Xcode console warnings are unrelated to this -- confirmed via Apple Developer Forum threads as a known, currently-unfixed **iOS 26 ("Liquid Glass") framework bug** in UIToolbar/button-bar internals (present since iOS 26 beta 1, acknowledged by Apple Developer Relations as OS-level, no app-side fix). Safe to ignore; AutoLayout self-recovers by breaking one of its own constraints, so there's no visible break, just console noise.

## Presentation Archive: scroll jumps to top while searching

Reported: sometimes, typing in the search box while scrolled down snaps the page back to the top.

Cause: narrowing/widening the live-filtered results list changes the page's height every keystroke, and the browser (WKWebView especially) can reset scroll to 0 mid-reflow even when the final, fully-updated page is tall enough to stay put -- a transient/intermediate height dip during the DOM update, not the final height.

Fix: in `app/components/presentation-search.gjs`'s `updateSearchQuery`, capture `window.scrollY` before updating `searchQuery` (which triggers the re-render), then reassert it with `window.scrollTo(0, scrollY)` inside `requestAnimationFrame` once the DOM has settled -- the same pattern `app/services/scroll-restoration.js` uses to restore scroll position across route transitions. If the filtered list is now genuinely too short to support the old position, the browser still naturally clamps to the real max scroll (not 0), so this only removes the _spurious_ full jump.

Not confirmed on-device (no iOS hardware/simulator available here) -- needs the usual `npm run cap:sync` + Xcode rebuild before it'll show up on the phone.

## Talk pages now show conference year/date/time

`app/routes/talk.js` was refactored to import the shared `app/data/presentations.js` module (instead of all five `program-YYYY.js` files plus a manual walk) and look up each talk's scheduling info by `talkId`. The resulting `year`/`date`/`time` are passed through to the model, and `app/templates/talk.gjs` renders them under the presenter name using the same "**ESUG <year>** &middot; <date> &middot; <time>" markup as the search results, for visual consistency.

## 2027 program preview no longer shows specific talks

The 2027 program preview page (`app/templates/program.gjs`) reused the 2026 program data to sketch out the shape of a typical ESUG day, but that meant it was displaying real 2026 talk titles and speakers under a "2027 preview" heading -- easy to misread as an actual 2027 announcement.

Fixed by deriving a `program2027Preview` constant from `program2026`: sessions with a `speaker` (an actual presentation, whether or not it has a `talkId`) are stripped down to a bare `{ time }`, so only the time slot remains visible; sessions without a `speaker` (Coffee Break, Lunch, the Awards competition, Show Us Your Project, and the Social event) are kept exactly as-is. The 4 day pills (from `ProgramSchedule`'s `@days`) are unaffected since the day/date structure itself wasn't touched. The intro copy was reworded to match ("here's the shape of a typical ESUG day"). The 2026 archive page (`esug2026-program.gjs`) is untouched and still shows the full 2026 program with every talk.

## 2027 program preview: added a closing lunch on Fri 9

The 2026 source agenda's last day ends at 12:00-12:30 with no lunch afterward (the real 2026 conference just didn't have one), but the 2027 preview should show a closing lunch on its last day. Rather than adding a fictitious session to `program-2026.js` (which must stay accurate to the real, sourced 2026 schedule), `app/templates/program.gjs` now appends a `{ time: '12:30 – 14:00', subject: 'Lunch' }` session specifically to the day labeled "Fri 9" when building `program2027Preview`.

## Past conference pages: removed "just getting started" notice and Photos tile

The 2022-2025 archive pages (`app/templates/esug20YY.gjs`) each had a "This archive is just getting started" `page-notice` paragraph left over from when those pages were first scaffolded. Removed it from 2022, 2023, 2024, and 2025 (these conferences are done, so the notice no longer applies) but left it on 2026, since that archive is still being filled in.

Also removed the "Photos" tile from the `exploreTiles` array on all five archive pages (2022-2026) -- it wasn't linked to a route (`active: false`, no `routeName`) and there's no photos feature yet. The tile images (`public/images/tiles/esug20YY-photos.jpg`) were left in place in case a Photos page gets built later.

## Removed the indirection to each past conference's program

Every archive page (`app/templates/esug20YY.gjs`, 2022-2026) used to have an "Explore" section with a single tile linking out to a separate `esug20YY-program` route/page. That indirection is gone: each archive page now embeds its `ProgramSchedule` directly, right where the tile used to be.

- "Explore" is now the program's own heading, e.g. "ESUG 2022 Conference Program", followed by the same intro line and day-pill schedule the old program page had.
- The five `esug20YY-program.js` routes and `esug20YY-program.gjs` templates were deleted; `router.js` no longer registers them.
- Each archive page now has its own `app/routes/esug20YY.js`, setting `programScheduleState.lastProgramRoute = 'esug20YY'` on activate (previously only the `-program` route did this) so a talk reached from an archive page's schedule still gets the right back-link and source note in `talk.gjs` (`SOURCE_NOTES` keys updated from `esug20YY-program` to `esug20YY`).
- `esug2026.gjs` keeps the day-label remapping that used to live in `esug2026-program.gjs` (program-2026.js's labels are the 2027 preview's dates, so the archive still remaps them to the real 7-10 July 2026 dates).
- `app/routes/application.js`'s scroll-restoration list now watches `esug2026` instead of `esug2026-program`.
- Comments in `presentations.js` and `program.gjs` that pointed at the now-deleted `esug2026-program.gjs` were updated to point at `esug2026.gjs`.
- The old per-year `-program.jpg` hero images and the `page-tile-grid`/`HomeTile` markup are unused now but weren't cleaned up, matching the "keep unused images for now" approach from the Photos tile removal.

## Simplified the "Conference Program" heading on archive pages

The heading above each embedded schedule on the archive pages (previously "ESUG <year> Conference Program", per the section above) was shortened to just "Conference Program" on all five archive pages -- the year is already in the page's own `<h1>` above it, so repeating it in the section heading was redundant.

## Dropped the "photos, and more" mention from archive intros

Each archive page's intro paragraph said the page would "grow into a collection of the ESUG <year> conference program with links to abstracts and presentations, photos, and more." Removed ", photos, and more" (there's no photos feature and nothing else planned), so it now reads "...with links to abstracts and presentations." Applied to all five archive pages (2022-2026).

## Archive intros trimmed to a single sentence

Removed "Over time, this page will grow into a collection of the ESUG <year> conference program with links to abstracts and presentations." from all five archive pages' intro paragraphs -- the program is already embedded on the page (per the "removed the indirection" change above), so there's nothing left to "grow into." Each intro is now just "Looking back on a great conference in <city>."

## Decoupled the 2027 preview from the 2026 program data

The 2027 Conference Program preview used to be computed from `program-2026.js` at runtime: it stripped out every session with a `speaker`, kept the breaks/lunch/awards/social sessions, and relied on `program-2026.js`'s day labels already being set to the _2027_ calendar dates (Tue 6 - Fri 9 July 2027) purely so this preview could reuse them directly -- which in turn forced the ESUG 2026 archive page to remap those labels back to the _real_ 2026 dates (Tue 7 - Fri 10 July 2026) just to display its own program correctly. Two files fighting over one set of day labels, just to keep the preview in sync.

Decoupled:

- **`app/data/program-2026.js`** now carries its own real 2026 day labels directly (Tue 7 - Fri 10 July 2026) -- no more borrowed 2027 dates. Header comment updated to match (it's no longer described as dual-purpose).
- **`app/templates/esug2026.gjs`** dropped the `ARCHIVE_DAY_LABELS`/remapping code entirely and now uses `program2026` directly, exactly like the other four archive pages.
- **`app/data/program-2027-preview.js`** (new) is a standalone data file for the 2027 preview: the same day _shape_ as before (4 days, Tue 6 - Fri 9 July 2027, with Coffee Break/Lunch/Awards competition/Show Us Your Project/Social event sessions and bare `{ time }` placeholders where talks will go), but hardcoded rather than derived from any other year's data. Its header comment documents exactly how to plug in a real session later (add `subject`, `talkId`, `speaker` to a slot).
- **`app/templates/program.gjs`** now imports `program2027Preview` straight from that new file -- no more `.map()`/stripping logic, and no more `program-2026.js` import at all.
- Updated stale comments and citations that pointed at the old coupling: `presentations.js`'s and `CREDITS.md`'s notes on where the real 2026 dates come from now point at `program-2026.js`'s own day labels instead of the (now-removed) remapping code.

Net effect: when the real 2027 schedule is ready, it's a matter of editing `program-2027-preview.js` directly (or swapping it for a proper `program-2027.js` once talks exist) -- no more risk of an edit to the 2026 archive's schedule silently changing the 2027 preview, or vice versa.

## Talk pages: "Submitted after the call for participation" note

Added an italic note under the "Abstract" heading on every talk page: "Submitted after the call for participation." (`app/templates/talk.gjs`, right before the abstract paragraphs).

Styling was refined in a follow-up: the note is smaller than body text (`font-size: 0.85rem`, new `.talk-abstract-note` class) and the visual gap between the "Abstract" heading and the note is now carried by the note's own `margin-bottom` rather than the heading's default bottom margin -- the heading got a second class, `.talk-abstract-heading`, with `margin-bottom: 0`, so it hugs the note directly above it, and the note has `margin-top: 0` / `margin-bottom: 1rem` to space itself from the abstract text that follows. Both classes are scoped to just this one heading/note pair (via distinct classes, not a shared selector), so no other `.talk-section-heading` section (About the speaker, Presentation, Video) is affected.

## Presentation Archive: removed the visible "Search" label

The "Search" text above the search input on the Presentation Archive page was redundant with the input's own placeholder ("Search by title, speaker, or year..."). Removed it visually, but kept the `<label>` and its text in the DOM -- just visually hidden (the standard screen-reader-only technique: `position: absolute`, 1x1px, clipped, no visible box) rather than deleted outright, so the input keeps a real accessible name for screen readers instead of relying on a placeholder alone. `.presentation-search-label` in `app/styles/app.css` carries the new hidden styling; `presentation-search.gjs` itself didn't need to change.

## Presentation Archive: sort ignores special characters

Reported: "(Turbo)Phausto: news from the pit lane" was sorting to the very top of the results list, ahead of every other title, because a leading "(" sorts before all letters in a plain string comparison.

Fixed in `app/data/presentations.js` with a new `sortKey()` helper used only for ordering (the displayed title is untouched): it strips everything that isn't a letter, digit, or whitespace (parentheses, colons, dashes, etc.), collapses the resulting whitespace, and sorts on that. So "(Turbo)Phausto..." now sorts as "TurboPhausto..." and lands alphabetically among the other T titles, right where it belongs.

Follow-up: rather than calling `sortKey()` inside the sort comparator (which would recompute it repeatedly during the sort), each presentation now stores its own precomputed `sortKey` field alongside `title`, computed once while the array is built, and the comparator just compares that field directly.

## Home page: "Archives" renamed to "Conference Archives"

The home page section heading for past-conference tiles (`app/templates/index.gjs`) now reads "Conference Archives" instead of "Archives".

## New "ESUG" section on the home page, with 4 new tiles/pages

Added a new home page section titled "ESUG" between the main conference tiles and Conference Archives, with 4 new active tiles, each with its own route and page:

- **About ESUG** (`about-esug`)
- **Membership and Support** (`membership-support`)
- **Become a Sponsor** (`become-a-sponsor`)
- **Sponsors** (`sponsors`)

New data: an `esugTiles` array in `app/data/home-tiles.js`. New routes registered in `app/router.js`; new `app/routes/*.js` + `app/templates/*.gjs` pairs for each, following the existing minimal-placeholder-page pattern (e.g. `showcase.gjs`) -- hero image, `<h1>`, and a one-line "will be published here once confirmed" notice, since real page copy hasn't been provided yet.

Tile/page copy uses UK English spelling (e.g. "organisation") per Koen's correction; the "Become a Sponsor" and "Sponsors" tile summaries were iterated on with Koen to drop "2027" and avoid repeating "sponsor"/"ESUG 2027" ("Support ESUG as a sponsor." / "The organisations supporting ESUG.").

Images: all 4 tiles (About ESUG, Membership and Support, Become a Sponsor, Sponsors) now have real tile/page images provided by Koen (`public/images/tiles/about-esug.jpg`, `membership-support.jpg`, `become-a-sponsor.jpg`, `sponsors.jpg`; all credited in `CREDITS.md`).

## Sponsors page: added Platinum / Golden / Silver tier sections

The Sponsors page (`app/templates/sponsors.gjs`) now has 3 sections -- "Platinum Sponsors", "Golden Sponsors", "Silver Sponsors" -- each rendering a logo grid from a new `app/data/sponsors.js` (`platinumSponsors`/`goldSponsors`/`silverSponsors` arrays, each sponsor shaped `{ name, logo, url }`, `logo` pointing at a file under `public/images/sponsors/`). All 3 arrays are empty for now (Koen will provide logos later); each section falls back to a "will be announced here" `page-notice` when its tier's array is empty.

New CSS in `app/styles/app.css` ("Sponsors page" block): `.sponsor-logo-grid` (a wrapping flex row) plus `.sponsor-logo`/`.sponsor-logo-platinum`/`-gold`/`-silver` (shared `object-fit: contain` sizing, with decreasing max-height/width per tier for a simple visual hierarchy). Each logo is wrapped in a link (`.sponsor-logo-link`) that opens the sponsor's `url` in a new tab, once one is provided.

## Platinum sponsor logos added

The Platinum Sponsors section on the Sponsors page now has its first 3 logos, provided by Koen: GemTalk Systems, Instantiations, and feenk (`app/data/sponsors.js`'s `platinumSponsors` array), each linking out to the sponsor's website. Logo files live in `public/images/sponsors/` (`gemtalk.png`, `instantiations.png`, `feenk.png`); credited in `CREDITS.md`.

The GemTalk Systems logo was supplied on a solid white background -- removed it (thresholded, matte-style alpha keying: pixels near-white become transparent with a smooth ramp at the edge, while the logo's grays/colors stay fully opaque) so it sits cleanly on the page like the other two logos, which already had transparent backgrounds.

## Golden sponsor logos added

The Golden Sponsors section on the Sponsors page now has its first 3 logos, provided by Koen: adesso, OHRA, and all: objects all: theTime (`app/data/sponsors.js`'s `goldSponsors` array), each linking out to the sponsor's website. Logo files live in `public/images/sponsors/` (`adesso.png`, `ohra.png`, `all-objects-all-the-time.png`); credited in `CREDITS.md`.

Like GemTalk Systems earlier, the adesso logo was supplied on a solid white background -- removed with the same thresholded alpha-keying approach so it sits cleanly on the page; OHRA and all: objects all: theTime were already supplied with a transparent background.

## Silver sponsor logos added -- Sponsors page now fully populated

The Silver Sponsors section on the Sponsors page now has its first 3 logos, provided by Koen: Lifeware, Smalltalk Consulting Ltd., and QqDataFruits (`app/data/sponsors.js`'s `silverSponsors` array), each linking out to the sponsor's website. Logo files live in `public/images/sponsors/` (`lifeware.png`, `smalltalk-consulting.png`, `qqdatafruits.png`); credited in `CREDITS.md`. All three tiers (Platinum/Gold/Silver) now have sponsors, so the "will be announced" fallback notice no longer shows on this page (it stays in the template for any future tier that goes back to empty).

The Smalltalk Consulting Ltd. logo was supplied on a solid white background, like GemTalk Systems and adesso before it, but a plain colour-key ("make near-white pixels transparent") would have also erased the logo's own internal white shapes -- the hot-air-balloon icon's white speech-bubble/paragraph-mark negative space, and the white counters inside the "a"s in "Smalltalk". Used a border-connected flood fill instead (via `scipy.ndimage.label`): only the near-white region connected to the image's outer edge is treated as background and faded to transparent (with the same smooth alpha ramp at the true edge as before); near-white pixels enclosed by colored logo content stay fully opaque. Same technique would apply to any future logo with white negative space inside it.

## Become a Sponsor: real copy from esug.org, proofread

Replaced the "will be published here once confirmed" placeholder on the Become a Sponsor page (`app/templates/become-a-sponsor.gjs`) with the actual sponsorship copy from the current ESUG site's Become a Sponsor page (`.panel-body` on https://esug.org/become_sponsor.html), fetched verbatim via the browser and then proofread/corrected rather than copied as-is. Corrections made: "User's Group" -> "User Group" (matches ESUG's own branding/logo, used elsewhere in this app); merged an awkward two-sentence repetition of "Summer Conference"; fixed a subject-verb agreement error ("Conferences ... attracts" -> "Conference ... attracts"); "finance, commercial and academia" -> "finance, commerce and academia" (parallel nouns); "Universities starting with Smalltalk" -> "Universities starting to teach Smalltalk" (clearer); "By Paying" -> "By paying" (capitalisation, matches the other two tiers); "but you get a 20% fee reduction" -> "and a 20% fee reduction" (additive, not contrastive); "people of your organisation" -> "people from your organisation" (both tiers); added a missing comma after the introductory "By sending people to the summer conference"; "For any question" -> "For any questions"; "Bank Transfer"/"CreditCard" -> "bank transfer"/"credit card" (not proper nouns); "recognized" -> "recognised" (UK spelling, per this project's convention). Link fixes: the relative "promotion.html" link now points at the absolute `https://esug.org/promotion.html`; the inline raw URL for the ESUG website is now a proper link (`https://esug.org/`) on the words "our ESUG website" instead of literal URL text; the closing "CreditCard" link, which pointed at an old wiki page with a session-specific query string that can't work for anyone else (and which no longer loads at all -- confirmed by trying it in the browser), was dropped -- "credit card" is now plain text with no link. Left the "(CD, Documentation)" mention in the Gold tier as-is (a substantive claim about the benefit, not a wording error) even though it reads as dated for a 2027 conference; worth flagging to Koen to update if it's no longer accurate.

## Become a Sponsor: tiers shown as colored bands

The Sponsorship Tiers section on the Become a Sponsor page no longer uses a plain bulleted list -- the three tiers (Silver/Golden/Platinum) are now rendered as bands side by side, left to right, each tinted with its tier color (`#c0c0c0` silver, `#ffd700` gold, `#e5e4e2` platinum -- flat colors, not gradients), with the tier name as its own heading above the existing benefit text (unchanged wording, just no longer prefixed with "<strong>Tier:</strong>" inline). New `.sponsorship-tier-bands`/`.sponsorship-tier`/`.sponsorship-tier-{silver,gold,platinum}` styles in `app/styles/app.css`.

Since this app is mostly used on a phone (via Capacitor) and three side-by-side bands would be unreadably narrow there, this introduces the stylesheet's first media query: the bands stack vertically (each still in its tier color) below 640px width, and lay out as a horizontal row at or above it. Used modern CSS range syntax (`@media (width >= 640px)`) per stylelint's `media-feature-range-notation` rule, already enforced by `npm run lint:css`.

## Become a Sponsor: price top-right, benefits as a bulleted list

Each tier band on the Become a Sponsor page now has a small header row -- the tier name on the left, its price on the right (e.g. "600,00&nbsp;&euro;/year" for Silver, "1300,00&nbsp;&euro;/year" for Golden, "3000,00&nbsp;&euro;/year" for Platinum) -- using a flex row with `justify-content: space-between` (new `.sponsorship-tier-header`/`.sponsorship-tier-price`/`.sponsorship-tier-price-period` styles). Below that, the tier's benefits are now a bulleted list (`.sponsorship-tier-benefits`) instead of a single paragraph of prose, using the same substantive content as before (e.g. Golden: "All Silver benefits", "Your logo featured in ESUG correspondence and distributions", "10% fee reduction on ESUG events for up to 5 people from your organisation").

Fixing this triggered stylelint's `no-descending-specificity` rule against the pre-existing `.venue-room-list li`/`.venue-room-list li:last-child` styles further down `app.css` (Talk detail page section): a bare `li` selector for one list appearing after a `li:last-child` selector for an unrelated list is flagged regardless of parent class. Resolved by moving the whole "Become a Sponsor page: tier bands" CSS block earlier in the file (right after "Generic sub-page layout", before it reaches any `:last-child` list overrides) and dropping the `.sponsorship-tier-benefits li:last-child { margin-bottom: 0; }` rule entirely, keeping only the plain `.sponsorship-tier-benefits li { margin-bottom: 0.4rem; }` -- the last bullet in each list now carries a small trailing margin before the band's own padding, a minor accepted tradeoff.

## Become a Sponsor: dropped a stale link, dropped "Summer" from "Summer Conference"

Removed the hyperlink on "promotion and support" in the opening paragraph (it pointed at `https://esug.org/promotion.html`, which Koen said is no longer relevant) -- the words stay as plain text, no link. Also replaced every instance of "Summer Conference"/"summer conference" in this page's copy with plain "conference" ("The ESUG conference is a yearly event", "The conference regularly attracts...", "sending people to the conference"), since the event is no longer referred to that way.

## Membership and Support: real copy from esug.org, proofread

Replaced the "will be published here once confirmed" placeholder on the Membership and Support page (`app/templates/membership-support.gjs`) with the actual copy from ESUG's own Membership and Support page. Note: Koen pointed at the `.panel-body` of `https://esug.org/promotion.html`, but that page's panel-body is actually the "Promotion" page (Mobility Support / Article Promotion / etc.) and doesn't match this page's content or the phrasing Koen described; the matching content -- including the exact phrases "actions to promote the use of Smalltalk" and "ESUG yearly conference" -- is on `https://esug.org/membership.html`, so that page's `.panel-body` was used instead.

Corrections made while proofreading: "European Smalltalk Users Group" -> "European Smalltalk User Group" (singular "User", matches ESUG's own branding used elsewhere in this app); "esug mailing list" -> "ESUG mailing list" (capitalised, matches acronym usage elsewhere); "ressources" -> "resources" (spelling); "on-line" -> "online"; "Attend to the ESUG yearly conference" -> "Attend the ESUG yearly conference" ("attend to" is the wrong verb for "be present at"); "The right to vote for board election" -> "The right to vote in board elections" (preposition and number); section headings "How to become a Member?" / "How to support ESUG?" -> Title Case ("How to Become a Member?" / "How to Support ESUG?"), matching the Title Case used for section headings elsewhere (e.g. "Sponsorship Tiers"). Per Koen's instructions, the link on "actions to promote the use of Smalltalk" was dropped (it pointed back at the "Promotion" page, not relevant here) and "ESUG yearly conference" was left unlinked (a link to the in-app conference page will be added once available) -- both are now plain text. Also dropped "either (or both)" from "To become a member of ESUG you can either (or both):" -- now just "To become a member of ESUG you can:".

## About ESUG: real copy from esug.org, proofread

Replaced the "will be published here once confirmed" placeholder on the About ESUG page (`app/templates/about-esug.gjs`) with the actual content from ESUG's own About Us page (`.panel-body` on `https://esug.org/about_us.html`), fetched verbatim via the browser and proofread. Sections, in the source's own order: Board, Contact ESUG, Legal Information, Our Goals, Mailing List, ESUG on Social Media.

Corrections made: "The ESUG Board as elected 2010" -> "The ESUG Board as elected in 2010" (missing preposition); the President's name was shown next to a bare URL on the source site -- turned it into a proper link on the name, matching the other board members; "University of Novisad" -> "University of Novi Sad" (spelling, matches ESUG's own spelling elsewhere on their site); "french-law association" -> "French-law association" (capitalise the proper adjective); "not subject to the VAT" -> "not subject to VAT"; "siret number" -> "SIRET number" (acronym); "meetings, periodic newsletter, software exchange" -> "meetings, a periodic newsletter, software exchange" (missing article); "organizing events like the Smalltalk Yearly Conference" -> "organising events such as the ESUG yearly conference" (UK spelling; matches "yearly conference" phrasing used elsewhere in the app); "local Smalltalk users groups" -> "local Smalltalk user groups" (x2, matches "European Smalltalk User Group" used elsewhere); "represent them towards discussions with vendors" -> "represent them in discussions with vendors"; "ESUG users usually meets at the yearly ESUG users conference and Object-Oriented Conferences, such as ECOOP and SPLASH" -> "ESUG users usually meet at the yearly ESUG conference and at Object-Oriented conferences such as ECOOP and SPLASH" (subject-verb agreement, dropped an awkward repeated "users"); "reached through e-mail" -> "reached by email"; added a missing comma before "you can send an email to" and "send a mail to" -> "send an email to"; "To Join the mailing list" -> "To join the mailing list"; the mailing-list signup URL, shown as plain text on the source site, is now a real link; "beyond!." -> "beyond!" (stray trailing period); "BlueSky" -> "Bluesky" (correct branding); renamed the "Mailinglist" heading to "Mailing List". Per Koen's instructions, "board@esug.org" (both mentions) is now a `mailto:` link so readers can email the board directly. Also reworded "Object-Oriented conferences such as ECOOP and SPLASH" -> "conferences on object-orientation such as ECOOP and SPLASH" per Koen's correction. Also removed the duplicate "board@esug.org" mention that appeared at the end of the "Our Goals" section (with "which broadcasts to all board members") -- that detail now lives only in the "Contact ESUG" section, folded into the one sentence there. Also fixed "Currently more than 500 Smalltalkers all over Europe and beyond!" -- a verbless fragment -- into a full sentence: "The mailing list currently connects more than 500 Smalltalkers from all over Europe and beyond!"

## Sponsors page: logos now link to sponsor websites

Updated the `url` field for every sponsor in `app/data/sponsors.js` with the website addresses Koen provided (the sponsors page template already linked each logo out to `sponsor.url` in a new tab, so no template change was needed). One sponsor's URL changed domain entirely, not just scheme: Smalltalk Consulting Ltd. now points at `https://www.johnmcintosh.pro/` (previously `https://www.smalltalkconsulting.com/`). A few others switched from `https://` to `https://www.` or plain `http://` to match exactly what Koen sent (GemTalk Systems, Instantiations, feenk, OHRA); adesso, all: objects all: theTime, Lifeware and QqDataFruits were already correct and unchanged.

## ESUG 2019 Archive added (built from the conference's Google Calendar, not agenda.html)

Added a sixth archived conference, ESUG 2019 (Cologne, 26-30 August 2019),
following the same "Looking back on a great conference in <city>" archive
pattern as 2022-2026, with one twist: ESUG 2019 predates the
`esug.org/YYYY-Conference/agenda.html` + `archive.esug.org` slide-deck
format used from 2022 onward, so there was no agenda page or slide archive
to source from.

- **Schedule** (`app/data/program-2019.js`): built by parsing the
  conference's public Google Calendar (Main Track `.ics` feed, linked from
  `esug.org/2019-Conference/conf2019.html`) with Python's `icalendar` +
  `recurring_ical_events` libraries -- the latter was needed to correctly
  expand the calendar's recurring Coffee Break/Lunch `VEVENT`s (with
  `RRULE`/`EXDATE`/`RECURRENCE-ID` overrides) into one occurrence per day,
  since a naive walk of the raw `VEVENT`s only surfaced each recurring
  break once. The calendar also contains leftover ESUG 2018 template
  events (wrong year) mixed in with the real 2019 ones -- filtered out by
  year. Wed 28 August ran two parallel tracks (Room A / Room B) for most of
  the day, unlike every other archived year (single-track); since the
  shared `ProgramSchedule` component has no column/track support, both
  sessions are listed at their shared time slot with `(Track A)` /
  `(Track B)` appended to the subject.
- **Talk data** (`app/data/talks-2019.js`): each calendar entry links to a
  GitHub-hosted Pillar talk file
  (`github.com/ESUG/esug.github.io`, `source` branch,
  `2019-Conference/talks/`) with the talk's title, speaker name(s),
  abstract, and bio. The GitHub API itself is blocked in the cloud sandbox
  (`add_repo` required), so the 60 talk files were fetched via
  `raw.githubusercontent.com` instead and parsed with a Python script
  (handling several inconsistent Pillar formats: `""Abstract:""` vs plain
  `Abstract:`, `Name:`/`Email:` field style, per-speaker `Name: bio text`
  labels, name particles like "van Os" that broke a naive capitalisation
  regex). A handful of talks needed hand fixes: two calendar entries
  ("Pharo News", "Rotten Green Tests") shared Stéphane Ducasse's bio from
  his "Learning by doing" talk since their own Pillar files had a title
  and abstract but no bio; "RPC in Smalltalk" needed its speaker/abstract
  split out by hand since the Pillar file had no section markers at all.
  Light copy-edits only (obvious typos fixed, e.g. "Smallalk" ->
  "Smalltalk", "Olekskandr" -> "Oleksandr"), matching the convention used
  for 2022-2026.
- **Slide links** (`presentationUrl` in `talks-2019.js`, added in a
  follow-up): ESUG 2019 does have a slide archive like the other years, at
  `https://archive.esug.org/ESUG2019/` (day folders `01Monday`-`05Friday`,
  with Wed's second track under a `room-B/` subfolder) -- it's just not
  linked from an `agenda.html` page, so it wasn't picked up by the initial
  build. PDFs were matched to talks positionally (day/room order) and spot-
  checked against a few PDFs' actual title slides. One Wed Track B slot,
  "Pharo IoT: Present and Future," had no GitHub Pillar file at all (hence
  no talk data in the initial build), but did have a PDF in `room-B/`; its
  title and speakers (Allex Oliveira, Marcus Denker, Norbert Hartl) were
  read off the deck's title slide and back-filled as `talkId`
  `319-oliv-pharo-iot-present-and-future` (numbered after 318 since
  301-318 were already assigned) with a `presentationUrl` but no
  abstract/bio, since none exists for it.
- **Video links** (`videoId` in `talks-2019.js`, added in a second
  follow-up): matched from the conference's YouTube playlist
  (`youtube.com/playlist?list=PLJ5nSnWzQXi8DPNpy1jCkjE4yE0WUtDP2`, 58
  entries) by title, using the built-in Browser pane's JS execution to read
  the JS-rendered playlist DOM (a plain fetch only returns static
  metadata). Video titles sometimes differ from the calendar/Pillar-file
  title -- e.g. "Kutoa: Programming the Web in Smalltalk" for 109-daws,
  whose PDF filename ("Programming-the-Web-in-Smalltalk.pdf") confirmed
  the match. 52 of the 61 catalogued talks got a `videoId`; the 9 without
  one are all of Wed 28's Track B talks (none were recorded/uploaded,
  including 319-oliv) plus `403-hins-2019-polymath-updates`. The playlist
  also includes 6 non-talk entries (a ZWEIDENKER sponsor promo, the
  Welcome session, the Innovation Technology Awards, both "Show Us Your
  Projects" social sessions, and a closing trailer) that were excluded from
  matching since they have no corresponding talkId.
- **Wiring**: new `esug2019` route/template (mirrors `esug2022.gjs`'s
  structure exactly), added to `router.js`; `talk.js` now also spreads in
  `talks-2019`; `talk.gjs`'s `SOURCE_NOTES` gained an `esug2019` entry;
  `presentations.js` gained `program2019`/`YEAR_DAY_DATES[2019]` so ESUG
  2019 talks appear in the Presentation Archive search; a new "ESUG 2019
  Archive" home page tile was added (in the Conference Archives section,
  after 2022, since it's the oldest archived year).
- **Image**: no real ESUG 2019/Cologne photo was available, so
  `public/images/tiles/esug2019.jpg` is currently a placeholder (a reused
  copy of `esug2022.jpg`) -- flagged in `CREDITS.md`, swap for a real photo
  when available.
- Verified with the standard rsync-based build/lint pipeline (see
  `esug-app-facts` memory) -- both pass clean; the only remaining `prettier
--check` warnings (`infra/README.md`, `package.json`) are pre-existing
  and unrelated to this change.

## ESUG 2018 Archive added (built from Koen-provided schedule.ics + archive.esug.org + YouTube)

Added a seventh archived conference, ESUG 2018 (Cagliari, 10-14 September
2018), following the same pattern as ESUG 2019 -- with the source material
handed over directly by Koen rather than fetched from scratch:

- **Schedule** (`app/data/program-2018.js`): built from a `schedule.ics`
  Google Calendar export Koen uploaded (the same underlying "Main Track"
  calendar used for the 2019 archive, which also carries leftover 2018
  template events -- this time the 2018-dated events are the real data).
  Unlike 2019's calendar, most 2018 entries carry the talk's full
  title/abstract/bio directly in the DESCRIPTION field, so no GitHub Pillar
  file lookup was needed. Thu 13 ran two parallel tracks for its
  late-morning block (11:00-13:00); both sessions are listed at their
  shared time slot with `(Track A)`/`(Track B)` appended, with track
  assignment following the numbering used by the slide archive (otherwise
  unlabelled by room). Excluded from the main program, matching how IWST is
  excluded from every other year: Registration, a "Tutorial: AI for
  Dummies" (Mon 10, overlapped two regular talk slots), and IWST itself
  (Tue 11, Thu 13, Fri 14). One real talk, "Brick" (Mon 10), has no
  confirmed speaker in any source (calendar, the archive's info.txt, or web
  search) and is listed without one rather than guessing.
- **Talk data** (`app/data/talks-2018.js`): title/abstract/bio sourced
  directly from the calendar DESCRIPTION field (light copy-edits: HTML
  stripped, `""Abstract:""`-style labels removed, obvious typos fixed).
  Two talks had no DESCRIPTION at all -- "GemStone Roadmap" and "Pharo
  IoT" -- their title and speakers were read off their slide decks' title
  slides instead (fetched from archive.esug.org).
- **Slide links** (`presentationUrl`): matched from
  https://archive.esug.org/ESUG2018/ (day folders `01-Monday`-`05-Friday`,
  numbered in schedule order, each with a per-talk folder holding the deck
  and an info.txt) -- fetched folder-by-folder since exact filenames
  weren't derivable from a pattern. 43 of 49 catalogued talks have a link;
  the rest were demos ("DemoOnly.txt") or never got slides ("MISSING" in
  the folder name).
- **Video links** (`videoId`): matched from the conference's YouTube
  playlist (Koen-provided URL,
  `youtube.com/playlist?list=PLJ5nSnWzQXi9RhA8zyKw_qelUpVVlumV9`, 25
  videos total) by title, using the built-in Browser pane's JS execution
  to read the `yt-lockup-view-model` DOM entries. 24 of 25 videos matched a
  talk; the 25th is the Welcome session, which has no talkId.
- **Wiring**: new `esug2018` route/template (mirrors `esug2019.gjs`'s
  structure exactly), added to `router.js` after `esug2019`; `talk.js` now
  also spreads in `talks-2018`; `talk.gjs`'s `SOURCE_NOTES` gained an
  `esug2018` entry; `presentations.js` gained `program2018`/
  `YEAR_DAY_DATES[2018]` so ESUG 2018 talks appear in the Presentation
  Archive search (now "seven conferences" everywhere that count was
  mentioned: `presentations.gjs`, its home tile summary, `CREDITS.md`); a
  new "ESUG 2018 Archive" home page tile was added (Conference Archives
  section, after 2019, since it's now the oldest archived year).
- **Image**: `public/images/tiles/esug2018.jpg` is a real AI-generated
  image Koen provided (a Cagliari/ESUG'18-themed collage, already sized
  1536x1024), matching the house convention -- credited in `CREDITS.md`.
- Verified with the standard rsync-based build/lint pipeline (see
  `esug-app-facts` memory) -- both pass clean; the only remaining `prettier
--check` warning (`infra/README.md`) is pre-existing and unrelated.

## Current state

All of the above is built, verified (build + lint passing), and saved in the project folder. Open: confirm the scroll-jump fix on device after `npm run cap:sync` + Xcode rebuild. Natural next steps: plug in the real ESUG 2027 schedule into `program-2027-preview.js` once available, ESUG 2026 videos (once available), further venue/content copy edits, or other conference pages.

## ESUG 2017 Archive added (built from the conference's public Google Calendar + YouTube)

Added an eighth archived conference, ESUG 2017 (Maribor, Slovenia, 4-8
September 2017), the earliest year yet -- sourced entirely from public web
data (no files handed over directly this time):

- **Schedule** (`app/data/program-2017.js`): built from the conference's
  public Google Calendar (Main Track `.ics` feed,
  `1b6gsg4lfp8nkuicn3clljjtn8@group.calendar.google.com` -- the exact
  calendar the user linked to, and the same one embedded, unmodified, by
  https://esug.org/2017-Conference/monday.html and its Tue-Fri
  equivalents, confirmed by fetching those pages and finding only an
  `<iframe>` to the same calendar). Fetched via the built-in Browser
  pane's `javascript_tool` (same-origin `fetch()` against the calendar's
  `basic.ics` export after navigating to `calendar.google.com`, since
  `WebFetch` is blocked by the calendar's `robots.txt`), then parsed into
  structured events with a small inline ICS parser (unfolding continuation
  lines, expanding `RRULE`/`RECURRENCE-ID` for the recurring
  Break/Lunch/IWST blocks, converting `Z` timestamps to Europe/Paris local
  time by adding the 2-hour CEST offset). Excluded from the program:
  Registration, IWST, and Camp Smalltalk (3 September, the day before the
  conference proper). Five real talks with a confirmed video but no
  DESCRIPTION and no speaker confirmable anywhere (calendar, playlist, web
  search) keep their `talkId`/video but no `speaker` rather than guessing
  one. Two further YouTube videos ("Iceberg", "PharoJS") don't appear in
  the calendar at all and aren't in the program either, for the same
  reason.
- **Talk data** (`app/data/talks-2017.js`): title/abstract/bio sourced
  directly from the calendar DESCRIPTION field, same as ESUG 2018.
- **No slide archive, but 9 real SlideShare PDFs added later**: confirmed
  by fetching https://archive.esug.org/ESUG2017/, which only has the
  venue-map PDF (no day folders like every later year) -- matching what
  the user said up front. Follow-up: the user asked about downloading the
  actual PDFs from SlideShare. SlideShare (now run by Scribd) gates
  "Download now"/"Download free for 30 days" behind account signup and
  what looks like a paid trial -- outside what Claude can do on the
  user's behalf -- but the user has his own SlideShare account; once he
  signed in (in the built-in Browser pane, which he can see and use
  directly -- Claude never handled his credentials), the same "Download"
  button produced a real file, and Claude clicked through the whole batch
  per his explicit instruction not to ask permission per file. Candidate
  decks were found by web-searching each talk's title/speaker (SlideShare's
  own in-site search doesn't reliably surface decks this old), but the
  `esug` account turned out to have re-uploaded similarly/identically
  titled decks from _other_ ESUG years under the same slug pattern --
  5 otherwise-plausible matches were caught and discarded after actually
  opening the deck and reading its title slide, which named a different
  year/conference (2015, 2016, 2019, 2022, or "Pharo Days 2017" instead of
  ESUG 2017): 'Running Pharo on the GemStone VM', 'GemStone/64 update and
  roadmap', 'VA Smalltalk Product Update and Roadmap', 'Bloc new
  hands-on', and 'Cargo'. One of those (the wrong-year PharoGs deck) had
  already been clicked/downloaded before the mismatch was caught; the
  stray file was deleted from the user's Downloads folder afterward. The
  remaining 9 confirmed talks each got a `presentationUrl` and a
  downloaded PDF in `~/Downloads/ESUG 2017 presentations/` on the user's
  machine; the other 23 of the 32 catalogued talks have no confirmed
  SlideShare deck. See `talks-2017.js`'s header comment for the full
  explanation.
- **Video links** (`videoId`): matched from the conference's YouTube
  playlist (`youtube.com/playlist?list=PLJ5nSnWzQXi_THfKwhzxFwbXy00YTi0uv`,
  34 videos) by title, reading each row's `aria-label` (this playlist's
  DOM used a newer `yt-lockup-view-model` structure where the anchor text
  itself is just the duration, unlike earlier years -- `aria-label` still
  carried the full title). 29 of the 32 talks matched a video.
- **Wiring**: new `esug2017` route/template (mirrors `esug2018.gjs`'s
  structure); `talk.js` now also spreads in `talks-2017`; `talk.gjs`'s
  `SOURCE_NOTES` gained an `esug2017` entry; `presentations.js` gained
  `program2017`/`YEAR_DAY_DATES[2017]` so ESUG 2017 talks appear in the
  Presentation Archive search (now "eight conferences" everywhere that
  count was mentioned: `presentations.gjs`, its home tile summary,
  `CREDITS.md`); a new "ESUG 2017 Archive" home page tile was added
  (Conference Archives section, after 2018, since it's now the oldest
  archived year).
- **Image**: `public/images/tiles/esug2017.jpg` is the background image
  the user uploaded directly with the request (a Cagliari/Maribor-style
  "looking back" desk collage, already sized 1536x1024, converted from PNG
  to JPEG to match the other tiles) -- credited in `CREDITS.md`.
- Verified with the standard rsync-based build/lint pipeline (see
  `esug-app-facts` memory) -- both pass clean; the only remaining
  `prettier --check` warning (`infra/README.md`) is pre-existing and
  unrelated.

## New "Hosting a Conference" tile/page in the Conferences section

Added a new tile to the home page's "Conferences" section (alongside "Past
Conferences"): "Hosting a Conference", linking to a new `host-a-conference`
route/page.

- `app/templates/host-a-conference.gjs` reproduces the text of
  https://esug.org/host_esug_events.html verbatim (Local Organizing
  Committee / Date and Location / Organization infos and prices) as a
  starting point -- to be edited/improved later, per the user.
- `public/images/tiles/host-a-conference.jpg` is an image Koen provided
  directly, used as both the tile background and the page hero (1536x1024
  JPEG, matching the other tiles).
- Wired into `app/router.js` and `app/data/home-tiles.js`
  (`conferencesTiles`); credited in `CREDITS.md`.
- Verified with the standard rsync-based build/lint pipeline -- both pass
  clean; the only remaining `prettier --check` warning (`infra/README.md`)
  is pre-existing and unrelated.

## Archive data migration: program-YYYY.js/talks-YYYY.js -> archive/<year>.json

First step of a larger plan (discussed with the user, not yet fully
implemented) to make this an evergreen app that gets reused for every
future ESUG conference, not a 2027-specific build: once ESUG 2027 is over,
the plan is to archive it the same way as every prior year and stand up
2028 tiles/pages in its place. The immediate blocker was that every
archived year duplicated an entire route + template + two data files
(`esug2015.js`/`.gjs`, `program-2015.js`, `talks-2015.js`, ... one set per
year) even though `program-schedule.gjs` and `presentation-search.gjs`
were already fully generic -- all eleven year templates were byte-for-byte
identical except for the year, city name, image path, and imported data
module.

- **Conversion**: `program-YYYY.js`/`talks-YYYY.js` are plain JS literals
  (no imports, so safe to evaluate directly) -- converted to
  `app/data/archive/<year>.json` with a one-off Node script that swapped
  each file's `export default` for `module.exports =` and `require()`'d
  the result, rather than hand-transcribing. Verified with a deep-equal
  check against the originals before deleting them. Each archive JSON
  also carries `year`, `city`, `country`, `heroImage`, `logoImage`, and
  `dayDates` (the full ISO dates each year's program only had
  weekday/day-of-month labels for -- previously hardcoded in
  `presentations.js`'s `YEAR_DAY_DATES`).
- **`app/data/archive/index.js`**: eager static imports of all ten
  `<year>.json` files (explicit imports, matching the codebase's existing
  convention, rather than a bundler-glob) exporting `archiveYears`
  (newest-first array), `archiveByYear` (lookup map), and `allTalks`
  (merged across years). To archive a future year: add its `<year>.json`
  here and one line to `archiveYears`.
- **One dynamic route**: `app/router.js`'s eleven `this.route('esugYYYY')`
  entries became `this.route('archive', { path: '/archive/:year' })`,
  with a single `app/routes/archive.js` + `app/templates/archive.gjs`
  (generalized from the old `esug2026.gjs`) replacing all eleven
  route/template pairs. `app/routes/application.js`'s scroll-restoration
  `RESTORABLE_ROUTES` list had a stray `'esug2026'` entry (scroll position
  was apparently only ever preserved for that one archived year) --
  changed to `'archive'`, which now covers every archived year.
- **`programScheduleState` service**: `lastProgramRoute` used to be just a
  route-name string, fine when every archived year had its own route name.
  Now that they all share `'archive'`, the service also tracks
  `lastProgramModels` (e.g. `[2026]`) so the talk detail page's back link
  (`<LinkTo @route={{...lastProgramRoute}} @models={{...lastProgramModels}}>`)
  still returns to the specific year. `talk.gjs`'s old `SOURCE_NOTES`
  lookup table (one hardcoded entry per archived year) became a small
  `sourceNote` getter that builds the string from `lastProgramModels[0]`.
- **`presentations.js`**: rebuilt to walk `archiveYears` instead of ten
  hand-maintained `program-YYYY.js` imports. Its final sort by title
  turned out to rely on an _undocumented_ tiebreak for presentations that
  share an exact title across years (e.g. a recurring "Company Update"
  talk) -- the old code's tie order was really just an accident of
  `Object.entries()` key insertion order in the old `YEAR_PROGRAMS`
  object. Caught by a script that rebuilt the presentations list under
  both the old and new iteration order and diffed them. Fixed with an
  explicit `|| a.year - b.year` tiebreak (oldest first) so the result no
  longer depends on iteration order -- a deliberate, minor, user-visible
  change to search result order for the ~14 titles this affects.
- **`home-tiles.js`**: `archiveTiles`' ten hand-written year entries are
  now `archiveYears.map(...)`. `home-tile.gjs`'s `<LinkTo>` needed a
  `@models` argument to support the archive route's `:year` segment
  (defaults to `[]` via a `routeModels` getter for every other, static-
  route tile, including the "Presentation Archive" tile which stays
  hand-written since it isn't year-based).
- **`past-conferences.gjs`**: its eleven hardcoded
  `<LinkTo @route="esugYYYY">` logo tiles (2015-2026) became a
  `{{#each archiveYears as |entry|}}` loop using each entry's `logoImage`/
  `city`/`country`. The non-linked legacy logo tiles for 2004-2014 and the
  year-only tiles for 1993-2003 (no archive page exists for those) were
  left untouched.
- **`app/data/archive/SOURCES.md`**: the deleted `program-YYYY.js`/
  `talks-YYYY.js` files' header comments (where each year's dates/talks
  data originally came from -- Google Calendar `.ics` feeds, esug.org
  agenda pages, etc.) were extracted here before deletion, since JSON
  can't carry comments and that provenance research (documented in this
  file's own earlier sessions above) shouldn't be lost.
- Verified with the standard rsync-based build/lint pipeline -- both pass
  clean; the only remaining `prettier --check` warning (`infra/README.md`)
  is pre-existing and unrelated. Also grepped the whole repo for dangling
  references to the deleted route names/files and cross-checked every
  static and dynamic `@route=` usage in the app against `router.js`'s
  route list by hand, since there's no route/render test coverage for the
  program/archive/talk pages to catch a bad route name at build time.
- **Not done yet** (separate, deliberately deferred): the "current
  edition" side of the plan -- runtime-fetched JSON for ESUG 2027's own
  tile activation/call-for-presentations/registration/program state (so
  those can change without an app-store release), and the actual
  archiving step/script for when ESUG 2027 ends and 2028 begins. Also
  still hardcoded to "ESUG 2027"/"Brussels, 6-9 July 2027": the home
  page header (`app/templates/index.gjs`) and `talk.gjs`'s
  `DEFAULT_SOURCE_NOTE`.
- Work done on a branch (`archive-data-migration`), not yet committed --
  left for the user to review (`git diff --staged`) before committing.

## Current-edition tile templating, and the plan for archiving tiles/pages

Follow-up to the archive data migration above. The user clarified two
things about the plan for when ESUG 2027 ends: (1) the ten "upcoming
conference" tiles (Venue, City, Travel, Accommodation, Call for
Presentations, Registration, Workshop, Award, Showcase, Program) and the
full pages they link to should all be preserved and stay reachable from
the ESUG 2027 Archive page, not discarded when 2028's tiles take over the
same tile slots -- so the archive page will look different (richer) from
ESUG 2027 onward than the 2015-2026 archive pages before it; and (2) the
tile text itself ("Where to stay during ESUG 2027.") shouldn't be
hardcoded per edition.

**Done now:**

- `app/data/current-edition.js`: a single record (`year`, `city`,
  `country`, `dates`, `venueName`) for the edition the app is currently
  promoting. `app/data/home-tiles.js`'s ten upcoming-conference tiles now
  build their `summary`/`date`/`badge` strings from this record via
  template literals instead of hardcoding "ESUG 2027"/"Brussels"/"VUB".
  Only the mechanical substitutions moved -- a real per-edition fact like
  "1 April" in a registration deadline, or which month an announcement is
  expected, still gets typed in by hand each edition (that's the
  "current-edition dynamic data" work discussed and deliberately deferred
  earlier, for when call-for-presentations/registration/program need to
  react to real dates without an app-store release).
- Same fix applied to the other places "ESUG 2027" was hardcoded outside
  the tiles themselves: the home page header and its logo path
  (`app/templates/index.gjs`), the root page title
  (`app/templates/application.gjs`), and the one-line placeholder notices
  on the Program and Workshop pages. Venue/City/Travel/Accommodation's own
  rich page content is deliberately NOT touched -- per the earlier
  decision, that stays hand-authored prose per edition, not
  template-generated.
- `app/templates/archive.gjs` now renders a tile grid (reusing the
  `HomeTile` component, same as the home page) when an archived year's
  record has a `tiles` field, alongside the program it already showed.
  No archived year has `tiles` yet (2015-2026 predate this and ESUG 2027
  hasn't happened), so this is inert scaffolding today -- it only starts
  rendering once a future archive step actually adds `tiles` to a year's
  JSON.

**Not done yet -- this is the plan for when ESUG 2027 actually ends**
(deliberately not built now: there's no real content yet to preserve, and
building the nested routes below before then would be speculative dead
code):

1. Resolve `current-edition.js` + `home-tiles.js`'s ten tiles into
   concrete values (no more template literals) and add them as a `tiles`
   array on a new `public/data/archive/2027.json`, alongside that year's
   `program`/`talks` (built the same way the 2015-2026 years were).
2. For each of the ten tiles' linked pages: copy that page's current
   template (`app/templates/venue.gjs`, etc.) into a year-namespaced
   template, and add matching nested routes under the archive route in
   `app/router.js`, e.g.:
   `this.route('archive', { path: '/archive/:year' }, function () { this.route('venue'); this.route('city'); /* ...all ten */ });`
   giving URLs like `/archive/2027/venue`. Point each of that year's
   `tiles` entries at the matching nested route
   (`routeName: 'archive.venue'`, etc.) instead of the live top-level
   route.
3. Add 2027's summary (year, city, country, heroImage, logoImage) to
   `app/data/archive/index.js`'s `archiveYears` (newest first, as usual).
4. Reset `current-edition.js` for the next edition (new year/city/venue)
   and reset `home-tiles.js`'s per-edition facts (`date`/`badge`/`active`)
   back to placeholder state for it -- the templated `summary`/title
   structure itself needs no changes.
5. Verify with the standard rsync-based build/lint pipeline, same as every
   other change to this app.

This preserves the same principle as the program/talks migration: rich,
non-uniform content (the venue/city/etc. pages) gets copied once per
edition transition rather than forced into a shared schema, while
everything mechanically derivable from "which edition is this" is
generated from one record instead of hand-duplicated.

## Archive data lazy-loaded at runtime (first step towards remote content)

The production build warned that the main JavaScript chunk was over 700 kB
(993 kB, 286 kB gzipped). About 800 kB of it was the ten archived years'
JSON, all statically imported via `app/data/archive/index.js`, so every
first visit to the website downloaded every year even if no archive page
was opened. Koen asked for the archive to be lazy-loaded as a first step,
since some content will later come from the internet.

- **Data moved**: `app/data/archive/<year>.json` -> `public/data/archive/<year>.json`
  (`git mv`, contents unchanged). Vite copies `public/` into `dist/`, so
  the files are served from the app's own origin on the website and are
  bundled into the Capacitor apps by `cap sync` -- the archive still
  works offline.
- **`app/data/archive/index.js`** is now just a bundled manifest:
  `archiveYears` holds each year's summary (year, city, country,
  heroImage, logoImage), enough for the home page's archive tiles and the
  Past Conferences page without fetching anything. `archiveByYear` and
  `allTalks` are gone.
- **New `archive` service (`app/services/archive.js`)**: the one place
  that knows where archive data lives (`BASE_URL`, currently
  `${rootURL}data/archive/`) -- point it at a remote location to serve
  the archive from the internet. `loadYear(year)` (cached promise per
  year; a failed load is forgotten so it is retried; resolves to null,
  without a request, for years not in the manifest), `loadAll()`,
  `presentations()` (the flattened search index, built once), and
  `findTalkYear(talkId)` (searches already-loaded years first and loads
  everything only when needed, since talk ids don't name their year).
  Requests go through WarpDrive's request manager
  (`store.requestManager.request`, ending in its Fetch handler) rather
  than raw `fetch()` -- the project's `warp-drive/no-external-request-patterns`
  lint rule forbids `fetch()` -- and bypass the store's JSON:API cache,
  since this data isn't JSON:API.
- **`app/data/presentations.js`** now exports a pure
  `buildPresentations(archiveYears)` instead of building a default export
  at module load.
- **Routes**: `archive` loads one year; `talk` finds the talk's year and
  builds that year's presentations to get presenter/date/time;
  `presentations` uses `archive.presentations()`.
- **New `app/templates/error.gjs`**: shown when a page's data fails to
  load ("This page could not be loaded. Please check your internet
  connection and try again.", with a link home). No loading template
  yet: local files load in milliseconds; worth adding once data comes
  from the network.
- **New `tests/unit/services/archive-test.js`** (5 tests), including a
  check that every manifest summary matches the fields in its year's JSON,
  so the two can't silently drift apart.
- **Result**: main chunk 993 kB -> 410 kB (286 -> 109 kB gzipped); the
  chunk-size warning is gone. Fetch behaviour checked in a production build
  with Playwright: home/past conferences fetch nothing, an archive page
  fetches only its year, navigating from a program to its talks fetches
  nothing more, Presentations or a directly opened talk link loads all
  years, and an aborted request shows the error page.
- Website caching: the deploy workflow invalidates CloudFront `/*`, so
  updated JSON reaches the edge on every deploy (same as images).
- Verified: build, ESLint and Prettier pass for the changed files (remaining
  lint findings -- three stylelint `no-descending-specificity` errors in
  `app.css`, Prettier on `venue.gjs`, `infra/README.md`, `package.json` --
  are pre-existing). `npm test` (16 tests) was run in the cloud container,
  since the device VM has no Chrome and its home volume was full.

## New "Smalltalk Archive" tile/page, with Videos and Press subpages

Coverage check against esug.org showed its whole "Smalltalk" menu (except
Companies) and the "Sponsoring Books" page were missing from the app.

- **New `smalltalk` route/page** (originally `smalltalk-archive`) (tile in the ESUG section, after
  Companies): merges esug.org's `smalltalk.html` and
  `smalltalk_archive.html` -- the ESUG Archive (archive.esug.org),
  Great Old Documents (The Smalltalk Report), the Smalltalk Book Anthology
  on HAL, and links to the two subpages below. The obsolete "Google Video"
  paragraph was dropped.
- **New `videos` page** (from `videos.html`): data-driven from a `sections`
  constant in the template; videos without a link show "(no longer
  available online)".
- **New `press` page** (from `press.html`): data-driven from a `years`
  constant. The 2005 PDFs are not linked (esug.org no longer links them).
  esug.org lists "Linux Magazine 85" for two consecutive 2006 articles;
  kept as is.
- **Past Actions**: new "Free Books" section with the remaining content of
  `freebook.html` (sponsored books and the Squeak by Example recipients).
- **Image**: `public/images/tiles/smalltalk.jpg` is AI-generated
  (ChatGPT), provided by Koen (1536x1024, converted from PNG to JPEG). Videos
  and Press have their own Koen-provided images,
  `public/images/tiles/videos.jpg` and `public/images/tiles/press.jpg`.
- Verified: build and ESLint pass (in the cloud container; the device VM's
  disk was too full for a verify copy), template-lint and Prettier pass on
  the changed files, and the pages render with no console errors
  (Playwright).
- **Videos page**: video titles link to their YouTube video/playlist
  directly (no separate "YouTube" links); the ESUG Conferences list has
  every conference playlist on the ESUG channel (2008-2026, newest first,
  with IWST and Show Us Your Project playlists as extra links on their
  year); "Deep into Smalltalk" added to "Squeak and Smalltalk".
- **Home page "Smalltalk Resources" section** (originally "Archives") (between "ESUG" and "Conferences", data
  in `generalArchiveTiles`): holds the Companies and Smalltalk tiles, moved
  out of the ESUG section. The "Smalltalk Archive" tile/page was renamed
  to "Smalltalk" at that point, and its route, template, route class and
  image were then renamed from `smalltalk-archive` to `smalltalk` (URL
  `/smalltalk`).
- **Videos and Press moved to the home page's "Smalltalk Resources" section** (tiles
  after Companies and Smalltalk, using their own images); they are no
  longer linked from the Smalltalk page, and their back links go home.
- **Past Conference Presentations section removed from the Smalltalk
  page**; its first sentence (slides of past conferences are in the ESUG
  Archive) is now the second paragraph of the Past Conferences page. The
  Smalltalk page no longer links to the Presentation Archive, so the
  short-lived `presentationsEntryRoute` back-link tracking was removed
  again (the Presentation Archive's back link goes home, as before).

## Companies form opens in the browser

The Companies page's "New Company" button used to open ESUG's ApptiveGrid
form in an in-app `<dialog>` with an iframe (`app/components/new-company-dialog.gjs`).
That is data collection through a web view, which Apple's App Privacy label
(and Google Play's Data safety form) would require declaring. The dialog was
removed: "New Company" is now a plain link (`registration-button` style) to
`NEW_COMPANY_FORM_URL` with `target="_blank"`, so the form opens in
Safari/Chrome in the native apps and in a new tab on the web -- on every
platform, per Koen's choice. The app itself thus collects no data, and the
App Store answer stays "Data Not Collected". The dialog CSS (`.form-dialog*`,
`button.registration-button`) was removed from `app/styles/app.css`.

## Side Events section on archive pages

Archive pages now show a "Side Events" list just below the Conference
Program, rendered from an optional `sideEvents` key (`[{ label, url?, links? }]`) in
`public/data/archive/<year>.json`. The entries come from each year's esug.org
conference page (`conf<year>.pillar` in the ESUG/esug.github.io repo). An
entry without a `url` is shown as plain text: the app does not link to
esug.org (see `DECISIONS.md`).

- IWST: 2022 (unlinked, its esug.github.io program page no longer exists);
  2023 (unlinked label followed by "Proceedings" (CEUR Vol-3627) and "Slides"
  (ESUG/esug.github.io repo) links, from the entry's optional
  `links: [{ label, url }]`; source: esug.org/2023-Conference/IWST2023.html);
  2026 (linked to `conf.researchr.org/home/iwst-2026`). 2024 and 2025 have
  their own IWST section instead (see below).
- isLoop summer school: 2025 (`isloop.pharo.org/2025-gdansk/`), 2026
  (`isloop.pharo.org/2026-plovdiv/`)
- Camp Smalltalk: 2022-2025, unlinked (2026's page is only a placeholder)
- "Show Us Your Project" YouTube playlist: linked from the "Show Us Your
  Project" sessions in the program, not from Side Events, for 2022 (Tue 23,
  Thu 25), 2024 (Tue 9, Thu 11) and 2026 (Wed 8). A program session without
  a `talkId` can carry an optional `url`, which
  `app/components/program-schedule.gjs` renders as an external link. 2023
  and 2025 have no separate playlist.

Decisions about what is deliberately not included are in `DECISIONS.md`.

## IWST program section on archive pages

An archived year can have its own IWST section ("IWST <year>") below the
Conference Program, rendered from an optional `iwstProgram` key in
`public/data/archive/<year>.json` (same day/session shape as `program`).
IWST talks have no talk pages, so sessions have a `speaker` but no
`talkId` and are not linked. So far 2024 (Tue 9 and Thu 11) and 2025 (Tue 1
and Wed 2) have one, from `<year>-Conference/agenda-workshop.md` in the
ESUG/esug.github.io repo, times checked against esug.org's rendered page;
the Room column is left out. Their IWST entries were removed from Side
Events. The source lists Yann Le Goff twice as an author of "Integrating
Executable Requirements in Prototyping" (2025); the app lists him once.

`ProgramSchedule` takes `@localDayState={{true}}` for a second schedule on
the same page, so its day pills keep their own selected day instead of
sharing `programScheduleState.selectedDayIndex` with the main program.

A year with an IWST section has no IWST entry in Side Events. Links that cover
the whole workshop are shown under its schedule, from an optional `iwstLinks`
key (`[{ label, url }]`): the proceedings for 2010-2012 and 2014-2017 (2011
also the ACM Digital Library and its video playlist, as its papers link no
videos). The old entries' links to the program PDF (2009, 2012) and to the
paper and slide folders were dropped: the schedule and the papers' own links
replace them.

## Report line on archive pages

Below "Looking back on a great conference in <city>." an archive page can show "Read <author>'s report on the
conference.", from an optional `report` key (`{ author, url }`) in `public/data/archive/<year>.json`. Only 2015 has one,
Niall Ross's report on archive.esug.org (linked from esug.org's Past Conferences page).

The 2022 Side Events entry "IWST 2022" now also links its CEUR proceedings (Vol-3325) via `links`.

## SlideShare links on talk pages

Talks can have a `slideshareUrl` next to `presentationUrl` in `public/data/archive/<year>.json`. The talk page's
Presentation section shows "Download the PDF slides" for `presentationUrl` and "Slides on SlideShare" for
`slideshareUrl`, whichever exist. ESUG 2017's nine SlideShare links moved from `presentationUrl` to `slideshareUrl`.

How the links were matched (November 2026), per year from 2026 down to 2015:

- The ESUG SlideShare account's full list (867 decks, `slideshare.net/esug?tab=presentations&page=N`) was scraped in
  the built-in browser. Deck IDs grow with upload time, so each conference's uploads form one ID range, which rules out
  same-titled re-uploads from other years.
- 2024-2026 deck descriptions often name the archive.esug.org PDF, which was matched against the talk's
  `presentationUrl`. Otherwise a deck was matched by title and speaker, read from the deck's title slide when the text
  didn't show it. Koen decided every case where title or speaker didn't clearly match.
- URLs use SlideShare's current form, `https://www.slideshare.net/slideshow/<slug>/<id>`; 2017's PharoThings deck keeps
  its older `slideshare.net/esug/<slug>` form because it isn't in the account's list.
- Decks for IWST talks, Show Us Your Project and welcome sessions without a talk page were not linked.
- ESUG 2026's "Modularity by Construction" (Guillermo Polito) got a talk page (`modularitybyconstruction`, abstract and
  bio from `2026-Conference/talks/2026-modularStories.md`) so its deck could be linked.

## App Store submission prep: support page and "To be announced" slots

- **`public/support.html`** (new): the App Store support URL,
  `https://d1rvuwcoi81v4t.cloudfront.net/support.html`. Same plain layout as
  `privacy-policy.html`: what the app is, the contact address
  (info@all-objects-all-the-time.st) and a short FAQ (no account, offline
  use, registration, supported devices, privacy). Apple requires a support
  URL with real contact details.
- **2027 programme preview**: the bare `{ time }` talk slots in
  `program-2027-preview.js` used to render as an empty row, which App Review
  can flag as placeholder content (guideline 2.1). `ProgramSchedule` now
  shows "To be announced" for a session without a `subject` (styled like a
  break). No archive year has such sessions, so only the preview changes. The
  preview intro now mentions the talk slots.

## ESUG 2017 slide PDFs on archive.esug.org

On 2 December 2026 the ESUG 2017 slides were uploaded to
`https://archive.esug.org/ESUG2017/<NN-Day>/` (31 PDFs; before that the folder only held the venue map). The file
names are the 'esug' SlideShare deck slugs, so the 17 talks whose `slideshareUrl` has a matching slug got a
`presentationUrl` in `public/data/archive/2017.json`, and every URL was checked to return 200. The Cargo PDF's title
slide names Christophe Demarey, so the Cargo session now has that `speaker`. The Mon 4 "Welcome" and "Pharo
consortium V20" sessions got new talk pages (`100-welcome`, `108-bera-pharo-consortium-v20`) holding just their PDF;
the consortium session now lists Clément Béra and Esteban Lorenzano (from its title slide). Dan Ware's Wed 6 "GemStone/64
company and business update" got a talk page too (`300-ware-gemstone-64-company-and-business-update`), linking his
"GemTalk Systems Overview" PDF. Bob Nemec's "Seaside based custom ERP system" (Tue 5) links
`trax-technical-highlights.pdf`, matched by its title slide and the talk's TRAX abstract. The other 10 PDFs (Iceberg
and nine apparent IWST papers, only two of which say IWST on their title slide) have no talk page and are not linked.
Details are in `app/data/archive/SOURCES.md` under 2017.

The title slides also named the speakers of "Moose reloaded" (Pavel Krivanek) and "Understanding the Pharo Dev
Process" (Guillermo Polito), which now have a `speaker`.

`ProgramSchedule` now styles a session as a break (grey italic) only when it has neither a `speaker` nor a `talkId`.
Before, every session without a speaker was italic, so talks with a talk page but no known speaker (ESUG 2017's
Welcome, Bloc new hands-on, Dimensional Analysis; ESUG 2016's Pharo Update and Pillar talk) looked like half a break.
A session linking to an external page instead (e.g. "Show Us Your Project") keeps the italic link style.

## Companies list read from ApptiveGrid

The Companies page's "Registered Companies" now show ESUG's ApptiveGrid "Companies" grid (the list esug.org's
companies page embeds), the same way the Conference Program page shows the website's program:

- `currentCompanies` in `app/data/companies.js` is a snapshot of the grid (14 December 2026, 21 companies), shown
  offline and until the grid has answered. Each company now has `dialects` besides `name` and `url`.
- `app/utils/companies-from-grid.js` turns the grid's entities into that shape, for the snapshot and the live list
  alike: only "Added to Website" entries, trimmed names, http(s) links only (scheme in lower case), known dialect names
  only (the grid's dialect field also holds free text such as "We can not make this public"), sorted by name. An empty
  or invalid answer keeps the list already shown.
- `remoteContent.refreshCompanies()` (`app/services/remote-content.js`) reads the grid on every visit to the page
  (`app/routes/companies.js`). The page shows each company's dialects as small labels (`.company-dialects`,
  `.company-dialect`).
- Each company shows its logo on the left (`.company-card`, `.company-logo`): the grid's `smallThumbnail` of its first
  logo, kept as `logo` (http(s) only, else null), loaded from ApptiveGrid's S3 bucket. The snapshot holds those URLs
  too, but the images are not bundled (DECISIONS.md, 2026-12-15): without a logo, or when it can't be loaded (offline),
  the box gets `.company-logo-missing` and stays empty, so the details still line up. Zweidenker's logo is white on a
  transparent background, so it shows as an empty white box until they upload a dark version.
- A world map above the list (`app/components/company-map.gjs`, DECISIONS.md 2026-12-18) shows every company it can
  place: by the grid's `location` (`{ lat, lon }`, checked and rounded to 4 decimals by the normaliser; 12 of 21
  companies have one), else by the city in `app/data/company-locations.js`, keyed by company name. The outline
  (`app/data/company-map.js`, 600x313, land and borders) is generated once by `npm run generate:company-map`
  (`scripts/generate-company-map.mjs`, Natural Earth 1:110m via the `world-atlas`, `d3-geo` and `topojson-client` dev
  dependencies) in a plain Mercator projection, so `app/utils/company-map.js` places dots with the same formula at
  runtime, with no map library. Dots closer than 20 map units merge into one with a number; tapping it lists its
  companies below the map (`.company-map-list`). Tapping a single company's dot, or a name in that list, scrolls to the
  card (`id="company-<slug>"`) and flashes it (`.company-card-highlight`). Companies that can't be placed are named in
  the caption.
- ApptiveGrid sends no CORS headers, so neither the website nor the native apps (`https://localhost`) can read
  `app.apptivegrid.de` directly. The app reads the grid's path on its own site instead: `infra/cloudfront.tf` adds
  ApptiveGrid as a second origin and a cache behavior for that one exact path (not cached, query string passed on,
  `SimpleCORS` headers), and `vite.config.mjs` proxies `/api/a/` to ApptiveGrid for the dev server. Until the Terraform
  change is applied, the hosted site answers that path with `index.html`, which fails as invalid JSON, so the page keeps
  the snapshot.
- Tests: `tests/unit/utils/companies-from-grid-test.js`, four companies tests in
  `tests/unit/services/remote-content-test.js`, `tests/acceptance/companies-test.js`, and `stubCompaniesGrid` in
  `tests/helpers/remote-content.js`.

The app only reads a public list, so the App Store answer stays "Data Not Collected".

## OVHcloud deploy next to AWS (new.esug.org)

- `.github/workflows/deploy-ovh.yml` uploads the built site to OVHcloud Web Hosting over SFTP on every push to `main`,
  once the repository variables are set. Setup steps: `hosting/ovh/README.md`.
- The native apps read their live data from `new.esug.org` (`app/services/remote-content.js`), because the iOS app can't
  read it from CloudFront (DECISIONS.md 2026-12-18). The AWS deploy stays for now: app versions built before that date
  have the CloudFront address built in.
- `hosting/ovh/.htaccess` and `apptivegrid-companies.php` replace what CloudFront does: router fallback, CORS headers, and the
  ApptiveGrid companies list.
