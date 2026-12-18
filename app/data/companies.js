// Companies using Smalltalk, shown on the "Companies" page.
//
// Source: https://esug.org/companies.html. That page embeds an ApptiveGrid
// page listing the companies registered through its "New Company" form.
// `currentCompanies` is a snapshot of that list (14 December 2026, with
// Audacis's logo added on 18 December), taken
// from the grid's API and passed through app/utils/companies-from-grid.js.
// Logos are the grid's small thumbnails, hosted by ApptiveGrid, so they only
// show when the device is online. Locations (12 of the 21 companies) place
// the companies on the page's map (app/data/company-map.js).
// It is what the page shows offline, or until the app has read the grid's
// latest list (app/services/remote-content.js).

export const NEW_COMPANY_FORM_URL =
  'https://app.apptivegrid.de/form?uri=/api/a/6229d48b322a681a3a99ce35/622a08ac322a685a8d99d0f2/BDOmRVrRfuAzfyGa0wk2MzubjFOjUzUblB0RZ0cU3clqVrSlMSh&embedded=true';

export const currentCompanies = [
  {
    name: 'adesso insurance solutions GmbH',
    url: 'https://www.adesso-insure.de/',
    dialects: ['VisualWorks'],
    logo: 'https://apptiveattachmentsprod-apptiveattachmentbucket-1g9k6859i00z1.s3.eu-central-1.amazonaws.com/ae16706b-cdd4-49ab-b6dd-fba14f1d951f',
    location: null,
  },
  {
    name: 'Agistral',
    url: 'https://agistral.ch',
    dialects: [],
    logo: null,
    location: null,
  },
  {
    name: 'ApptiveGrid GmbH',
    url: 'http://www.apptivegrid.de',
    dialects: ['Pharo'],
    logo: 'https://apptiveattachmentsprod-apptiveattachmentbucket-1g9k6859i00z1.s3.eu-central-1.amazonaws.com/f8e56f0b-9bda-462e-ba57-c9a321994be6',
    location: { lat: 50.9389, lon: 6.9331 },
  },
  {
    name: 'Audacis',
    url: 'https://all-objects-all-the-time.st/',
    dialects: ['Pharo'],
    logo: 'https://apptivegrid-pub.s3.nl-ams.scw.cloud/6229d48b322a681a3a99ce35/6229d4f63572c1fa8aa7eba2/8af0b3cd-3eef-4784-a527-61e46ca64eff',
    location: { lat: 50.767, lon: 4.3081 },
  },
  {
    name: 'Base.golf',
    url: 'https://base.golf',
    dialects: ['Pharo'],
    logo: 'https://apptiveattachmentsprod-apptiveattachmentbucket-1g9k6859i00z1.s3.eu-central-1.amazonaws.com/9ee69a29-bb9a-4cc9-8554-ecf0e373a889',
    location: { lat: -38.5796, lon: -58.7233 },
  },
  {
    name: 'Berger-Levrault',
    url: 'http://www.berger-levrault.com/',
    dialects: ['Pharo'],
    logo: 'https://apptiveattachmentsprod-apptiveattachmentbucket-1g9k6859i00z1.s3.eu-central-1.amazonaws.com/9f1459ad-6942-4323-9466-6b45e9cc52bb',
    location: null,
  },
  {
    name: 'Computas AS',
    url: 'http://computas.com',
    dialects: [],
    logo: 'https://apptiveattachmentsprod-apptiveattachmentbucket-1g9k6859i00z1.s3.eu-central-1.amazonaws.com/a51f5862-ef4d-4d71-a57b-fbb32f5ebeac',
    location: { lat: 59.9139, lon: 10.7522 },
  },
  {
    name: 'Inspired.org',
    url: 'https://www.inspired.org',
    dialects: ['GemStone', 'Pharo', 'VAST'],
    logo: 'https://apptiveattachmentsprod-apptiveattachmentbucket-1g9k6859i00z1.s3.eu-central-1.amazonaws.com/954e7675-e9d4-44d9-8385-39ef3cdf497d',
    location: null,
  },
  {
    name: 'Lifeware',
    url: 'https://www.lifeware.ch/',
    dialects: ['Pharo', 'GemStone'],
    logo: 'https://apptiveattachmentsprod-apptiveattachmentbucket-1g9k6859i00z1.s3.eu-central-1.amazonaws.com/4ffa8d11-6560-4700-ac09-c2d28ae8b373',
    location: { lat: 46.0168, lon: 8.9044 },
  },
  {
    name: 'MetaCase',
    url: 'https://metacase.com/',
    dialects: ['VisualWorks'],
    logo: 'https://apptiveattachmentsprod-apptiveattachmentbucket-1g9k6859i00z1.s3.eu-central-1.amazonaws.com/9f79ae26-1889-464f-9a3f-fb20a7ed1666',
    location: null,
  },
  {
    name: 'mindclue GmbH',
    url: 'https://www.mindclue.ch/',
    dialects: ['Pharo', 'GemStone'],
    logo: null,
    location: { lat: 47.5596, lon: 7.5886 },
  },
  {
    name: 'Modelligent GmbH',
    url: 'https://modelligent.com',
    dialects: ['Pharo', 'VAST'],
    logo: null,
    location: { lat: 48.2081, lon: 16.3713 },
  },
  {
    name: 'mutabiT',
    url: 'https://mutabit.com',
    dialects: ['Pharo'],
    logo: 'https://apptiveattachmentsprod-apptiveattachmentbucket-1g9k6859i00z1.s3.eu-central-1.amazonaws.com/89e895c4-b6cd-4884-8575-1bcd2a8eb934',
    location: null,
  },
  {
    name: 'Natural Software Services SL',
    url: 'http://natural-software.eu',
    dialects: ['VAST'],
    logo: 'https://apptiveattachmentsprod-apptiveattachmentbucket-1g9k6859i00z1.s3.eu-central-1.amazonaws.com/c599373d-d32d-4700-a6e5-e28edab5fd31',
    location: { lat: 39.6216, lon: 2.7437 },
  },
  {
    name: 'Nootrix',
    url: 'https://plc3000.com',
    dialects: ['Pharo'],
    logo: 'https://apptiveattachmentsprod-apptiveattachmentbucket-1g9k6859i00z1.s3.eu-central-1.amazonaws.com/51210cce-29cb-4c9c-bb93-d69f2b99687e',
    location: { lat: 50.3826, lon: 3.0502 },
  },
  {
    name: 'Orderflow',
    url: 'https://www.orderflow.be',
    dialects: ['Pharo', 'GemStone'],
    logo: 'https://apptiveattachmentsprod-apptiveattachmentbucket-1g9k6859i00z1.s3.eu-central-1.amazonaws.com/8e321f00-f779-47b5-ad01-8424356df954',
    location: null,
  },
  {
    name: 'Projector Software GmbH',
    url: 'https://projector.de',
    dialects: ['Pharo', 'VAST'],
    logo: null,
    location: null,
  },
  {
    name: 'Spesenfuchs GmbH',
    url: 'https://spesenfuchs.de',
    dialects: ['Pharo'],
    logo: 'https://apptiveattachmentsprod-apptiveattachmentbucket-1g9k6859i00z1.s3.eu-central-1.amazonaws.com/c42636cb-3f32-4fe4-a7c6-1b12204aba43',
    location: null,
  },
  {
    name: 'Stel it',
    url: 'https://stel-it.nl',
    dialects: ['Pharo'],
    logo: null,
    location: { lat: 52.2292, lon: 5.1669 },
  },
  {
    name: 'The Hokus Platform SàRL',
    url: 'https://www.thehokusplatform.com',
    dialects: [],
    logo: null,
    location: { lat: 49.6041, lon: 6.1367 },
  },
  {
    name: 'Zweidenker GmbH',
    url: 'http://zweidenker.de',
    dialects: ['Pharo'],
    logo: 'https://apptiveattachmentsprod-apptiveattachmentbucket-1g9k6859i00z1.s3.eu-central-1.amazonaws.com/488ac4d9-eb5a-4070-842e-2f146f12da74',
    location: { lat: 50.9349, lon: 6.935 },
  },
];
