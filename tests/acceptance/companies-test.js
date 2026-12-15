import { module, test } from 'qunit';
import { click, visit } from '@ember/test-helpers';
import { setupApplicationTest } from 'esug-2027-app/tests/helpers';
import { currentCompanies } from 'esug-2027-app/data/companies';
import { stubCompaniesGrid } from 'esug-2027-app/tests/helpers/remote-content';

module('Acceptance | companies', function (hooks) {
  setupApplicationTest(hooks);

  test('offline, the page lists the companies bundled in the app', async function (assert) {
    stubCompaniesGrid(this.owner, () => {
      throw new TypeError('Failed to fetch');
    });
    await visit('/companies');

    assert.dom('.publication-card').exists({ count: currentCompanies.length });
    assert.dom('.publication-card .publication-title').hasText(currentCompanies[0].name);
  });

  test('the map shows the located companies and names those outside it', async function (assert) {
    stubCompaniesGrid(this.owner, () => {
      throw new TypeError('Failed to fetch');
    });
    await visit('/companies');

    // 12 companies have a location: Base.golf is outside the map, and
    // ApptiveGrid and Zweidenker (both in Cologne) share a dot.
    assert.dom('.company-map-dot').exists({ count: 10 });
    assert.dom('.company-map-dot-target[aria-label="ApptiveGrid GmbH, Zweidenker GmbH"]').exists();
    assert.dom('.company-map figcaption').hasText('Not on this map: Base.golf.');

    await click('.company-map-dot-target[aria-label="Lifeware"]');

    assert.dom('#company-lifeware').hasClass('company-card-highlight');
  });

  test("online, the page lists the grid's companies with their dialects", async function (assert) {
    stubCompaniesGrid(this.owner, () => ({
      items: [
        {
          status: 'Added to Website',
          company_name: 'New Company',
          url: 'https://new.example',
          smalltalk_dialect: ['Pharo', 'GemStone'],
          logo: [{ smallThumbnail: 'https://s3.example/logo' }],
        },
        { status: 'Added to Website', company_name: 'Other Company', url: 'https://other.example' },
      ],
    }));
    await visit('/companies');

    assert.dom('.publication-card').exists({ count: 2 });
    assert.dom('.publication-card:first-child .publication-title').hasText('New Company');
    assert.dom('.publication-card:first-child .publication-url a').hasAttribute('href', 'https://new.example');
    assert.dom('.publication-card:first-child .company-dialect').exists({ count: 2 });
    assert.dom('.publication-card:first-child .company-logo img').hasAttribute('src', 'https://s3.example/logo');
    assert.dom('.publication-card:last-child .company-logo').hasClass('company-logo-missing');
    assert.dom('.publication-card:last-child .company-logo img').doesNotExist();
  });
});
