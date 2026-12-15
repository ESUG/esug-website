// Companies using Smalltalk, shown on the "Companies" page.
//
// Source: https://esug.org/companies.html. That page embeds an ApptiveGrid
// page listing the companies registered through its "New Company" form.
// `currentCompanies` is a snapshot of that list (14 December 2026), taken
// from the grid's API and passed through app/utils/companies-from-grid.js.
// Logos are the grid's small thumbnails, hosted by ApptiveGrid, so they only
// show when the device is online. Locations (12 of the 21 companies) place
// the companies on the page's map (app/data/company-map.js).
// It is what the page shows offline, or until the app has read the grid's
// latest list (app/services/remote-content.js).
// `oldCompanies` are the page's "old entries" (Pillar source
// companies.pillar in https://github.com/ESUG/esug.github.io), grouped by
// country. They have not been reviewed yet: many of these companies
// probably no longer use Smalltalk, and many links are likely dead.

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
    logo: null,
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

export const oldCompanies = [
  {
    country: 'Argentina',
    companies: [
      {
        name: '10 Pines',
        url: 'http://www.10pines.com/',
        note: 'Agile software development and services',
      },
      {
        name: 'aleReimondo',
        url: 'http://www.alereimondo.com/',
      },
      {
        name: 'Arduino Software',
        url: 'http://www.arduinosoftware.com/',
      },
      {
        name: 'Mercap Software',
        url: 'http://www.mercapsoftware.com/',
      },
      {
        name: 'Psiware',
        url: 'http://www.psiware.com.ar/',
      },
    ],
  },
  {
    country: 'Australia',
    companies: [
      {
        name: 'Bedarra',
        url: 'http://www.bedarra.com/',
      },
    ],
  },
  {
    country: 'Belgium',
    companies: [
      {
        name: 'CBFA',
        url: 'http://www.cbfa.be/',
        note: 'Uses a Smalltalk application for its insurance division',
      },
      {
        name: 'KBC',
        url: 'http://www.kbc.be/',
        note: 'Has a Smalltalk application for printing its fund guides',
      },
      {
        name: 'MediaGeniX NG',
        url: 'http://www.mediagenix.tv/',
      },
      {
        name: 'RAAT',
        url: 'http://www.raat.be/',
        note: 'Their application "Nectar" is based on VisualWorks',
      },
      {
        name: 'Roots',
        url: 'http://www.roots.be/',
        note: 'Smalltalk consultancy',
      },
    ],
  },
  {
    country: 'Brazil',
    companies: [
      {
        name: 'Apprise',
        url: 'http://www.apprise.com.br/',
      },
      {
        name: 'Objective Solutions',
        url: 'http://www.objective.com.br/',
      },
    ],
  },
  {
    country: 'Canada',
    companies: [
      {
        name: 'Bombardier Aerospace',
        url: 'http://iflybombardier.com/',
        note: 'Commercial aircraft, Toronto, Canada',
      },
      {
        name: 'Interfacing Technologies',
        url: 'http://www.interfacing.com/',
      },
      {
        name: "Marque d'or",
        url: 'http://www.marquedor.com/',
      },
      {
        name: 'Minidata',
        url: 'http://www.minidata.ca/',
        note: 'Provides scheduling software for distribution centres and batch manufacturing',
      },
      {
        name: 'Northwater Objects Inc.',
        url: 'http://www.northwatercapital.com/',
      },
      {
        name: 'SageTea Group',
        url: 'http://sageteagroup.com/',
      },
      {
        name: 'Telna',
        url: 'http://telna.com',
        note: 'Communications',
      },
    ],
  },
  {
    country: 'Czech Republic',
    companies: [
      {
        name: 'e-Fractal',
        url: 'http://www.efractal.cz/',
      },
    ],
  },
  {
    country: 'Denmark',
    companies: [
      {
        name: 'CDM',
        url: 'http://www.cdm.dk/',
      },
      {
        name: 'sPeople ApS',
        url: 'http://www.speople.dk/',
      },
    ],
  },
  {
    country: 'France',
    companies: [
      {
        name: 'AFC Europe',
        url: 'http://www.afceurope.com/',
      },
      {
        name: 'Laboratoire Pasteur-CERBA',
      },
      {
        name: 'Ontologos Corp',
        url: 'http://www.ontologos-corp.com/',
      },
      {
        name: 'Oxiane',
        url: 'http://www.oxiane.com',
      },
      {
        name: 'Pharo Consortium',
        url: 'http://consortium.pharo.org',
      },
      {
        name: 'Sodifrance',
        url: 'http://www.sodifrance.fr/',
      },
      {
        name: 'Sopragroup',
        url: 'http://www.sopragroup.com/',
      },
    ],
  },
  {
    country: 'Germany',
    companies: [
      {
        name: 'Andrena objects',
        url: 'http://www.andrena.de/',
      },
      {
        name: 'ATLAS.ti Scientific Software Development GmbH',
        url: 'http://www.atlasti.com/',
      },
      {
        name: 'Collogia',
        url: 'http://www.collogia.de',
        note: 'See also www.collphir.de',
      },
      {
        name: 'EWE TEL GmbH',
        url: 'http://www.ewetel.de/',
      },
      {
        name: 'eXept Software',
        url: 'http://www.exept.de/',
      },
      {
        name: 'Georg Heeg',
        url: 'http://www.heeg.de/',
      },
      {
        name: 'HRworks',
        url: 'http://www.hrworks.de/',
      },
      {
        name: 'Intelligent Views',
        url: 'http://www.i-views.de/',
      },
      {
        name: 'Kontolino',
        url: 'https://www.kontolino.de',
      },
      {
        name: 'OBJECT dynamics Software',
        url: 'http://www.objdyn.com/',
      },
      {
        name: 'objektfabrik',
        url: 'http://www.objektfabrik.de/',
      },
      {
        name: 'omeleon GmbH',
        url: 'http://omeleon.de/',
      },
      {
        name: 'SmallCharts',
        url: 'http://www.smallcharts.de/',
      },
      {
        name: 'Spesenfuchs',
        url: 'https://www.spesenfuchs.de',
      },
      {
        name: 'straightec GmbH',
        url: 'http://www.straightec.de/',
      },
      {
        name: 'Tomcat computer GmbH',
        url: 'http://www.tomcat.de/',
      },
      {
        name: 'Tricept Informationssysteme AG',
        url: 'http://www.tricept.de/',
      },
    ],
  },
  {
    country: 'Greece',
    companies: [
      {
        name: 'Delta Pi Systems',
        url: 'http://www.delta-pi-systems.eu/',
      },
    ],
  },
  {
    country: 'Hungary',
    companies: [
      {
        name: 'Gal Zsolt (CalmoSoft)',
        url: 'http://calmosoft.webnode.hu/',
      },
      {
        name: 'Giscom Kkt',
        url: 'http://www.giscom.hu/index.php/en/',
      },
    ],
  },
  {
    country: 'India',
    companies: [
      {
        name: 'HCL Technologies',
        url: 'http://www.hcltech.com/',
      },
      {
        name: 'VeServ',
        url: 'http://www.veserv.co.in/',
      },
    ],
  },
  {
    country: 'Italy',
    companies: [
      {
        name: 'EDOR Metodi Quantitativi',
        url: 'http://www.edor.it/',
      },
      {
        name: 'Prometeo Informatica',
        url: 'http://www.promet.it/',
      },
      {
        name: 'Telebit Consulting',
        url: 'http://www.telebitconsulting.it/',
      },
    ],
  },
  {
    country: 'Luxembourg',
    companies: [
      {
        name: 'Clearstream',
        note: 'Has an internal VSE application',
      },
    ],
  },
  {
    country: 'The Netherlands',
    companies: [
      {
        name: 'ADP',
        url: 'http://www.adp.nl/productenendiensten/personeelsadministratie/permanii/',
        note: 'Their application "Perman II" is based on ObjectStudio',
      },
      {
        name: 'LEI',
        url: 'http://www.lei.nl/',
      },
      {
        name: 'Nationaal Spaarfonds',
        url: 'http://www.nationaalspaarfonds.nl/',
        note: 'Part of Delta Lloyd Group. Its front office, mid office and insurance web shop are actively developed in VA Smalltalk.',
      },
      {
        name: 'Sogyo',
        url: 'http://www.sogyo.nl/',
        note: 'Consultancy and projects',
      },
      {
        name: 'Soops',
        url: 'http://www.soops.nl/',
      },
    ],
  },
  {
    country: 'Russia',
    companies: [
      {
        name: 'PharoCloud',
        url: 'https://www.pharocloud.com',
      },
      {
        name: 'Sakhalin Diocese of the Russian Orthodox Church',
        url: 'http://pravosakh.ru',
      },
    ],
  },
  {
    country: 'Slovenia',
    companies: [
      {
        name: 'e-racuni.com',
        url: 'http://e-racuni.com',
      },
      {
        name: 'Eranova',
        url: 'http://www.eranova.si/',
      },
      {
        name: 'Geoplin',
        url: 'http://www.geoplin.si/',
      },
    ],
  },
  {
    country: 'South Africa',
    companies: [
      {
        name: 'FinWorks',
        url: 'http://www.finworks.biz/',
      },
    ],
  },
  {
    country: 'Spain',
    companies: [
      {
        name: 'AGBO Business Architecture S.L.',
        url: 'http://www.easyjob.net/',
      },
    ],
  },
  {
    country: 'Switzerland',
    companies: [
      {
        name: 'AICOS',
        url: 'http://www.aicos.com/',
        note: 'VisualWorks applications for the statistical design of experiments and material flow simulation',
      },
      {
        name: 'Aloba',
        url: 'http://www.aloba.ch/',
      },
      {
        name: 'Brine',
        url: 'http://www.brinesa.ch/',
      },
      {
        name: 'DV',
        url: 'http://www.dvbern.ch/',
      },
      {
        name: 'ESEC',
        url: 'http://www.esec.com/',
      },
      {
        name: 'G.H.O.S.T',
        url: 'http://www.ghost.ch/',
      },
      {
        name: 'Graubündner Kantonalbank',
        url: 'http://www.gkb.ch/',
      },
      {
        name: 'Inextenso SARL',
        url: 'http://www.inextenso.com/',
      },
      {
        name: 'Less Informatik AG',
        url: 'http://www.less.ch/',
      },
      {
        name: 'Marwik Informatik',
        url: 'http://www.mix.ch/',
      },
      {
        name: 'MetaProg',
        url: 'http://www.metaprog.com/',
      },
      {
        name: 'netstyle.ch',
        url: 'http://www.netstyle.ch/',
      },
      {
        name: 'Suisa',
        url: 'http://www.suisa.ch/',
      },
    ],
  },
  {
    country: 'United Kingdom',
    companies: [
      {
        name: 'J.P. Morgan',
        url: 'http://www.jpmorgan.com/',
      },
      {
        name: 'LShift',
        url: 'http://www.lshift.net/',
      },
      {
        name: 'Object Arts',
        url: 'http://www.object-arts.com/',
      },
      {
        name: 'PineSoft',
        url: 'http://www.pinesoft.co.uk/',
      },
    ],
  },
  {
    country: 'United States',
    companies: [
      {
        name: 'Caesar Systems',
        url: 'http://caesarsystems.com/',
      },
      {
        name: 'Cincom Smalltalk',
        url: 'http://smalltalk.cincom.com/',
      },
      {
        name: 'Corlew Solutions',
        url: 'http://corlewsolutions.com/',
      },
      {
        name: 'FPL',
        note: 'Juno Beach, Florida',
      },
      {
        name: 'GemStone',
        url: 'http://www.gemstone.com/',
      },
      {
        name: 'HRWorks',
        url: 'http://www.hrworks.com/',
      },
      {
        name: 'ICE',
        note: 'Atlanta',
      },
      {
        name: 'Instantiations',
        url: 'http://www.instantiations.com/',
      },
      {
        name: 'J.P. Morgan',
        url: 'http://www.jpmorgan.com/',
      },
      {
        name: 'Kscape',
        url: 'http://www.kscape.com/',
      },
      {
        name: 'NYK',
        note: 'New Jersey/Washington',
      },
      {
        name: 'OOCL',
        note: 'San Jose, California',
      },
      {
        name: 'Shaffer Consulting',
        url: 'http://www.shaffer-consulting.com/',
      },
      {
        name: 'US Medical Record Specialists',
        url: 'http://www.usmedrec.com/',
      },
    ],
  },
];
