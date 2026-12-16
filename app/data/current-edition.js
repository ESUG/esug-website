// The conference edition the app is currently promoting -- the "upcoming"
// tiles on the home page (app/data/home-tiles.js) and the header banner
// (app/templates/index.gjs) are generated from this one record rather
// than hardcoding the year/city/venue separately in each place that
// mentions them.
//
// When this edition ends and archives (see app/data/archive/index.js and
// PROJECT-SUMMARY.md's "Archiving a conference edition" notes), this
// record and the tiles it feeds get frozen into that year's
// public/data/archive/<year>.json, and this file is reset for the next
// edition.
export default {
  year: 2027,
  city: 'Brussels',
  country: 'Belgium',
  dates: '6-9 July 2027',
  // First and last day of the conference, in local time. The home page
  // title says "Get ready for" before startDate, "Welcome to" from startDate
  // through endDate, and "Thanks for joining" from the day after endDate
  // (app/utils/header-title.js).
  startDate: '2027-07-06',
  endDate: '2027-07-09',
  // Call for Presentations (app/utils/call-for-presentations-phase.js): the
  // call opens on callOpens and closes after submissionDeadline.
  callOpens: '2027-02-01',
  submissionDeadline: '2027-05-01',
  // Technology Award Competition (app/utils/award-phase.js): submission
  // opens on awardSubmissionOpens and closes after awardSubmissionDeadline.
  awardSubmissionOpens: '2027-03-01',
  awardSubmissionDeadline: '2027-07-05',
  // Show Us Your Project (app/utils/showcase-phase.js): demo registration
  // opens on showcaseOpens and closes after showcaseDeadline.
  showcaseOpens: '2027-06-01',
  showcaseDeadline: '2027-07-02',
  // From this day on the Conference Program tile says the program is
  // confirmed and the page drops its "not published yet" notice
  // (app/utils/program-is-confirmed.js).
  programConfirmed: '2027-06-01',
  // Call for Student Volunteers (app/utils/student-volunteers-phase.js):
  // applications open on volunteerApplicationsOpen and close after
  // volunteerApplicationDeadline.
  volunteerApplicationsOpen: '2027-04-15',
  volunteerApplicationDeadline: '2027-05-15',
  // Registration phases (app/utils/registration-phase.js): early registration
  // opens on registrationOpens, late registration starts on
  // lateRegistrationStarts, and registration closes after endDate.
  registrationOpens: '2027-03-01',
  lateRegistrationStarts: '2027-04-02',
  venueName: 'the Vrije Universiteit Brussel (VUB)',
};
