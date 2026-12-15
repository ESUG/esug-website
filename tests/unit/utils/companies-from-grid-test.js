import { module, test } from 'qunit';
import companiesFromGrid from 'esug-2027-app/utils/companies-from-grid';

function entity(fields) {
  return {
    status: 'Added to Website',
    company_name: 'Acme',
    url: 'https://acme.example',
    smalltalk_dialect: [],
    ...fields,
  };
}

module('Unit | Utility | companies-from-grid', function () {
  test('it lists published companies by name, ignoring case', function (assert) {
    const companies = companiesFromGrid([
      entity({ company_name: 'Zweidenker GmbH' }),
      entity({ company_name: 'adesso insurance solutions GmbH' }),
      entity({ company_name: 'Not yet', status: 'New' }),
      entity({ company_name: 'Berger-Levrault' }),
    ]);

    assert.deepEqual(
      companies.map((company) => company.name),
      ['adesso insurance solutions GmbH', 'Berger-Levrault', 'Zweidenker GmbH'],
    );
  });

  test('it trims names and leaves out entries without a name', function (assert) {
    const companies = companiesFromGrid([entity({ company_name: 'Lifeware ' }), entity({ company_name: '  ' })]);

    assert.deepEqual(
      companies.map((company) => company.name),
      ['Lifeware'],
    );
  });

  test('it keeps http(s) links only, with the scheme in lower case', function (assert) {
    const companies = companiesFromGrid([
      entity({ company_name: 'A', url: 'HTTPS://spesenfuchs.de' }),
      entity({ company_name: 'B', url: 'http://zweidenker.de' }),
      entity({ company_name: 'C', url: 'javascript:alert(1)' }),
      entity({ company_name: 'D', url: 'www.example.com' }),
      entity({ company_name: 'E', url: null }),
    ]);

    assert.deepEqual(
      companies.map((company) => company.url),
      ['https://spesenfuchs.de', 'http://zweidenker.de', null, null, null],
    );
  });

  test('it keeps known dialect names only', function (assert) {
    const [company] = companiesFromGrid([
      entity({ smalltalk_dialect: ['Pharo', 'We can not make this public', 'GemStone'] }),
    ]);

    assert.deepEqual(company.dialects, ['Pharo', 'GemStone']);
  });

  test("it takes the first logo's small thumbnail, if it is http(s)", function (assert) {
    const companies = companiesFromGrid([
      entity({
        company_name: 'A',
        logo: [{ smallThumbnail: 'https://s3.example/a' }, { smallThumbnail: 'https://s3.example/b' }],
      }),
      entity({ company_name: 'B', logo: [] }),
      entity({ company_name: 'C', logo: [{ smallThumbnail: 'data:image/png;base64,AAAA' }] }),
      entity({ company_name: 'D' }),
    ]);

    assert.deepEqual(
      companies.map((company) => company.logo),
      ['https://s3.example/a', null, null, null],
    );
  });

  test('it keeps locations with both coordinates in range, rounded to 4 decimals', function (assert) {
    const companies = companiesFromGrid([
      entity({ company_name: 'A', location: { lat: 50.93892239999999, lon: 6.933056199999999 } }),
      entity({ company_name: 'B', location: null }),
      entity({ company_name: 'C', location: { lat: 95, lon: 6 } }),
      entity({ company_name: 'D', location: { lat: '50.9', lon: 6 } }),
      entity({ company_name: 'E' }),
    ]);

    assert.deepEqual(
      companies.map((company) => company.location),
      [{ lat: 50.9389, lon: 6.9331 }, null, null, null, null],
    );
  });

  test('it returns null when there is nothing to list', function (assert) {
    assert.strictEqual(companiesFromGrid(undefined), null);
    assert.strictEqual(companiesFromGrid([]), null);
    assert.strictEqual(companiesFromGrid([entity({ status: 'New' })]), null);
  });
});
