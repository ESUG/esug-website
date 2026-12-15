import { module, test } from 'qunit';
import { visit } from '@ember/test-helpers';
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

  test("online, the page lists the grid's companies with their dialects", async function (assert) {
    stubCompaniesGrid(this.owner, () => ({
      items: [
        {
          status: 'Added to Website',
          company_name: 'New Company',
          url: 'https://new.example',
          smalltalk_dialect: ['Pharo', 'GemStone'],
        },
      ],
    }));
    await visit('/companies');

    assert.dom('.publication-card').exists({ count: 1 });
    assert.dom('.publication-card .publication-title').hasText('New Company');
    assert.dom('.publication-card .publication-url a').hasAttribute('href', 'https://new.example');
    assert.dom('.publication-card .company-dialect').exists({ count: 2 });
  });
});
