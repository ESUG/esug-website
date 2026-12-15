import { module, test } from 'qunit';
import { setupTest } from 'esug-2027-app/tests/helpers';
import program2027Preview from 'esug-2027-app/data/program-2027-preview';
import { currentCompanies } from 'esug-2027-app/data/companies';
import { stubCompaniesGrid, stubWebsiteFile } from 'esug-2027-app/tests/helpers/remote-content';

module('Unit | Service | remote-content', function (hooks) {
  setupTest(hooks);

  function stubWebsite(owner, result) {
    stubWebsiteFile(owner, 'program-2027.json', result);
    return owner.lookup('service:remote-content');
  }

  const remoteDays = [{ id: 'day-1', label: 'Tue 6', sessions: [{ time: '9:00 – 9:30', subject: 'Remote talk' }] }];

  test('it shows the bundled program before the website has answered', function (assert) {
    const remoteContent = this.owner.lookup('service:remote-content');

    assert.strictEqual(remoteContent.program2027, program2027Preview);
    assert.false(remoteContent.program2027IsRemote);
  });

  test("it shows the website's program once it is read", async function (assert) {
    const remoteContent = stubWebsite(this.owner, () => ({ days: remoteDays }));

    await remoteContent.refreshProgram2027();

    assert.deepEqual(remoteContent.program2027, remoteDays);
    assert.true(remoteContent.program2027IsRemote);
  });

  test('it keeps the bundled program when the website cannot be reached', async function (assert) {
    const remoteContent = stubWebsite(this.owner, () => {
      throw new TypeError('Failed to fetch');
    });

    await remoteContent.refreshProgram2027();

    assert.strictEqual(remoteContent.program2027, program2027Preview);
    assert.false(remoteContent.program2027IsRemote);
  });

  test("it keeps the bundled program when the website's copy is not a program", async function (assert) {
    const remoteContent = stubWebsite(this.owner, () => ({ days: [{ label: 'Tue 6' }] }));

    await remoteContent.refreshProgram2027();

    assert.strictEqual(remoteContent.program2027, program2027Preview);
    assert.false(remoteContent.program2027IsRemote);
  });

  const gridItems = [
    {
      status: 'Added to Website',
      company_name: 'New Company ',
      url: 'https://new.example',
      smalltalk_dialect: ['Pharo'],
    },
  ];

  test('it shows the bundled companies before the grid has answered', function (assert) {
    const remoteContent = this.owner.lookup('service:remote-content');

    assert.strictEqual(remoteContent.companies, currentCompanies);
    assert.false(remoteContent.companiesIsRemote);
  });

  test("it shows the grid's companies once they are read", async function (assert) {
    stubCompaniesGrid(this.owner, () => ({ items: gridItems }));
    const remoteContent = this.owner.lookup('service:remote-content');

    await remoteContent.refreshCompanies();

    assert.deepEqual(remoteContent.companies, [
      { name: 'New Company', url: 'https://new.example', dialects: ['Pharo'], logo: null, location: null },
    ]);
    assert.true(remoteContent.companiesIsRemote);
  });

  test('it keeps the bundled companies when the grid cannot be reached', async function (assert) {
    stubCompaniesGrid(this.owner, () => {
      throw new TypeError('Failed to fetch');
    });
    const remoteContent = this.owner.lookup('service:remote-content');

    await remoteContent.refreshCompanies();

    assert.strictEqual(remoteContent.companies, currentCompanies);
    assert.false(remoteContent.companiesIsRemote);
  });

  test('it keeps the bundled companies when the grid lists none', async function (assert) {
    stubCompaniesGrid(this.owner, () => ({ items: [] }));
    const remoteContent = this.owner.lookup('service:remote-content');

    await remoteContent.refreshCompanies();

    assert.strictEqual(remoteContent.companies, currentCompanies);
    assert.false(remoteContent.companiesIsRemote);
  });
});
