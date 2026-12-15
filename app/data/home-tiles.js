// Data for the home page tiles.
//
// Flip `active` to `true` once a section has real content/dates, and update
// `date` with the real value. Everything here is a placeholder until the
// organizing committee confirms details.
//
// All `image` values point at files under public/images/tiles/ so the app
// works fully offline. See CREDITS.md for sources and licenses.

import { archiveYears } from './archive';
import currentEdition from './current-edition';
import awardPhase from '../utils/award-phase';
import callForPresentationsPhase from '../utils/call-for-presentations-phase';
import registrationPhase from '../utils/registration-phase';
import showcasePhase from '../utils/showcase-phase';
import studentVolunteersPhase from '../utils/student-volunteers-phase';
import programIsConfirmed from '../utils/program-is-confirmed';

// Tiles for the upcoming conference edition (app/data/current-edition.js).
// Only the year/city/venue substitutions below are mechanical; `date` and
// `badge` are real per-edition facts (an actual deadline, an actual
// announcement month) that still need setting by hand each edition -- see
// current-edition.js's header comment.
export default [
  {
    id: 'venue',
    title: 'Conference Venue',
    summary: `ESUG ${currentEdition.year} will be hosted at ${currentEdition.venueName}.`,
    date: 'Venue confirmed',
    active: true,
    routeName: 'venue',
    image: '/images/tiles/venue.jpg',
  },
  {
    id: 'city',
    title: 'City Information',
    summary: `Discover ${currentEdition.city}, the host city of ESUG ${currentEdition.year}.`,
    date: '',
    active: true,
    routeName: 'city',
    image: '/images/tiles/city.jpg',
  },
  {
    id: 'travel',
    title: 'Trip Information',
    summary: `How to reach ${currentEdition.city} by air, rail, and road.`,
    date: '',
    active: true,
    routeName: 'travel',
    image: '/images/tiles/travel.jpg',
  },
  {
    id: 'accommodation',
    title: 'Accommodation',
    summary: `Where to stay during ESUG ${currentEdition.year}.`,
    date: '',
    active: true,
    routeName: 'accommodation',
    image: '/images/tiles/accommodation.jpg',
  },
  {
    id: 'call-for-presentations',
    title: 'Call for Presentations',
    summary: `Submit your talk proposal for ESUG ${currentEdition.year}.`,
    date: `Call opens on 1 February ${currentEdition.year}`,
    active: true,
    routeName: 'call-for-presentations',
    image: '/images/tiles/call-for-presentations.jpg',
    // The date line says which phase the call is in.
    schedule(today) {
      switch (callForPresentationsPhase(today)) {
        case 'open':
          return { date: `Submission deadline: 1 May ${currentEdition.year}` };
        case 'closed':
          return { date: 'Submission is closed' };
        default:
          return {};
      }
    },
  },
  {
    id: 'registration',
    title: 'Conference Registration',
    summary: `Register to attend ESUG ${currentEdition.year}.`,
    date: `Early registration opens on 1 March ${currentEdition.year}`,
    // Always active, so people can read the prices before registration
    // opens. The date line says which registration phase it is.
    active: true,
    routeName: 'registration',
    image: '/images/tiles/registration.jpg',
    schedule(today) {
      switch (registrationPhase(today)) {
        case 'early':
          return { date: `Early registration is open until 1 April ${currentEdition.year}` };
        case 'late':
          return { date: 'Late registration is open' };
        case 'closed':
          return { date: 'Registration is closed' };
        default:
          return {};
      }
    },
  },
  {
    id: 'iwst',
    title: 'International Workshop on Smalltalk Technologies',
    summary: 'Co-located with the main conference.',
    date: `Submission deadline: 14 March ${currentEdition.year}`,
    active: true,
    badge: `March ${currentEdition.year}`,
    routeName: 'iwst',
    image: '/images/tiles/workshop.jpg',
  },
  {
    id: 'isloop',
    title: 'International School on Live Object-Oriented Programming',
    summary: 'isLoop: a three-day summer school on Pharo.',
    date: `Registration deadline: 15 May ${currentEdition.year}`,
    active: false,
    badge: `May ${currentEdition.year}`,
    routeName: 'isloop',
    image: '/images/tiles/isloop.jpg',
  },
  {
    id: 'award',
    title: 'Technology Award Competition',
    summary: "Compete for ESUG's Innovation Technology Award.",
    date: `Submission deadline: 2 July ${currentEdition.year}`,
    active: true,
    routeName: 'award',
    image: '/images/tiles/award.jpg',
    // The date line says which phase submission is in.
    schedule(today) {
      switch (awardPhase(today)) {
        case 'not-open':
          return { date: `Submission open on 1 June ${currentEdition.year}` };
        case 'closed':
          return { date: 'Submission is closed' };
        default:
          return {};
      }
    },
  },
  {
    id: 'showcase',
    title: 'Show Us Your Project',
    summary: 'Present your Smalltalk project to the community.',
    date: `Submission deadline: 2 July ${currentEdition.year}`,
    active: true,
    routeName: 'showcase',
    image: '/images/tiles/showcase.jpg',
    // The date line says which phase demo registration is in.
    schedule(today) {
      switch (showcasePhase(today)) {
        case 'not-open':
          return { date: `Submission open on 1 June ${currentEdition.year}` };
        case 'closed':
          return { date: 'Submission is closed' };
        default:
          return {};
      }
    },
  },
  {
    id: 'student-volunteers',
    title: 'Call for Student Volunteers',
    summary: `Help run ESUG ${currentEdition.year} and join the community.`,
    date: `Application deadline: 15 May ${currentEdition.year}`,
    active: true,
    routeName: 'student-volunteers',
    image: '/images/tiles/student-volunteers.jpg',
    // The date line says which phase applications are in.
    schedule(today) {
      switch (studentVolunteersPhase(today)) {
        case 'not-open':
          return { date: `Application opens on 15 April ${currentEdition.year}` };
        case 'closed':
          return { date: 'Applications are closed' };
        default:
          return {};
      }
    },
  },
  {
    id: 'program',
    title: 'Conference Program',
    summary: 'The conference at a glance.',
    date: 'Available in June',
    active: true,
    routeName: 'program',
    image: '/images/tiles/program.jpg',
    schedule(today) {
      return programIsConfirmed(today) ? { date: 'Program confirmed' } : {};
    },
  },
  {
    id: 'practical-information',
    title: 'Practical Information',
    summary: 'Everything you need to know on site.',
    date: '',
    active: true,
    routeName: 'practical-information',
    image: '/images/tiles/practical-information.jpg',
  },
  {
    id: 'organising-committee',
    title: 'Organising Committee',
    summary: `Meet the people organising ESUG ${currentEdition.year}.`,
    date: '',
    active: true,
    routeName: 'organising-committee',
    image: '/images/tiles/organising-committee.jpg',
  },
];

// Tiles for the ESUG organisation itself, shown in their own "ESUG"
// section on the home page. Images to be provided separately.
export const esugTiles = [
  {
    id: 'about-esug',
    title: 'About ESUG',
    summary: 'Learn about the European Smalltalk User Group.',
    date: '',
    active: true,
    routeName: 'about-esug',
    image: '/images/tiles/about-esug.jpg',
  },
  {
    id: 'membership-support',
    title: 'Membership and Support',
    summary: 'Become a member of ESUG and see how to get support.',
    date: '',
    active: true,
    routeName: 'membership-support',
    image: '/images/tiles/membership-support.jpg',
  },
  {
    id: 'promotion',
    title: 'Promotion',
    summary: 'How ESUG promotes Smalltalk in industry and academia.',
    date: '',
    active: true,
    routeName: 'promotion',
    image: '/images/tiles/promotion.jpg',
  },
  {
    id: 'become-a-sponsor',
    title: 'Become a Sponsor',
    summary: 'Support ESUG as a sponsor.',
    date: '',
    active: true,
    routeName: 'become-a-sponsor',
    image: '/images/tiles/become-a-sponsor.jpg',
  },
  {
    id: 'sponsors',
    title: 'Sponsors',
    summary: 'The organisations supporting ESUG.',
    date: '',
    active: true,
    routeName: 'sponsors',
    image: '/images/tiles/sponsors.jpg',
  },
  {
    id: 'code-of-conduct',
    title: 'Code of Conduct',
    summary: 'The expected behaviour for everyone in the ESUG community.',
    date: '',
    active: true,
    routeName: 'code-of-conduct',
    image: '/images/tiles/code-of-conduct.jpg',
  },
  {
    id: 'past-conferences',
    title: 'Past Conferences',
    summary: 'Every ESUG conference since 1993.',
    date: '',
    active: true,
    routeName: 'past-conferences',
    image: '/images/tiles/past-conferences.jpg',
  },
  {
    id: 'host-a-conference',
    title: 'Hosting a Conference',
    summary: 'What it takes to bring the ESUG conference to your city.',
    date: '',
    active: true,
    routeName: 'host-a-conference',
    image: '/images/tiles/host-a-conference.jpg',
  },
];

// Tiles for the "Smalltalk Resources" section on the home page, shown between the
// "ESUG" and "Conference Archives" sections: Smalltalk resources beyond ESUG
// itself. Not to be confused with `archiveTiles` below, which are the
// "Conference Archives" section.
export const generalArchiveTiles = [
  {
    id: 'companies',
    title: 'Companies',
    summary: 'Companies around the world that use Smalltalk.',
    date: '',
    active: true,
    routeName: 'companies',
    image: '/images/tiles/companies.jpg',
  },
  {
    id: 'smalltalk',
    title: 'Smalltalk',
    summary: 'Historical documents and old Smalltalk books.',
    date: '',
    active: true,
    routeName: 'smalltalk',
    image: '/images/tiles/smalltalk.jpg',
  },
  {
    id: 'videos',
    title: 'Videos',
    summary: 'ESUG conference playlists and other Smalltalk videos.',
    date: '',
    active: true,
    routeName: 'videos',
    image: '/images/tiles/videos.jpg',
  },
  {
    id: 'press',
    title: 'Press',
    summary: 'Articles about Smalltalk published in magazines.',
    date: '',
    active: true,
    routeName: 'press',
    image: '/images/tiles/press.jpg',
  },
];

// Tiles for past conferences, shown in their own "Archives" section on
// the home page, separate from the upcoming edition's tiles above.
export const archiveTiles = [
  {
    id: 'presentations',
    title: 'Presentation Archive',
    summary: 'Search every ESUG talk since 1993 by title, speaker, or year.',
    date: '',
    active: true,
    routeName: 'presentations',
    image: '/images/tiles/presentations.jpg',
  },
  ...archiveYears.map((entry) => ({
    id: `esug${entry.year}-archive`,
    title: `ESUG ${entry.year} Archive`,
    summary: `Looking back on a great conference in ${entry.city}.`,
    date: '',
    active: true,
    routeName: 'archive',
    routeModels: [entry.year],
    image: entry.heroImage,
  })),
];

// Tiles for the "About this App" section at the bottom of the home page.
export const appTiles = [
  {
    id: 'about-this-app',
    title: 'About the ESUG App',
    summary: 'Everything you want to know.',
    date: '',
    active: true,
    routeName: 'about-this-app',
    image: '/images/tiles/about-this-app.jpg',
  },
];
