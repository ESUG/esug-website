import { module, test } from 'qunit';
import { visit } from '@ember/test-helpers';
import { setupApplicationTest } from 'esug-2027-app/tests/helpers';
import { homeTile, setToday } from 'esug-2027-app/tests/helpers/clock';

const SUBMIT_BUTTON = '.award-submission .registration-button';
const SUBMISSION_URL =
  'https://app.apptivegrid.de/api/r/684145e69cb3a3a01af31d8f/68652ebe2d7a85cbedf53eb1/BDOmRVrRfuAzfyGa0wADzayepgs79IoG80P499maX34GsvRtXt3';

function awardTile() {
  return homeTile('Technology Award Competition');
}

module('Acceptance | award', function (hooks) {
  setupApplicationTest(hooks);

  module('before 1 March 2027', function (hooks) {
    hooks.beforeEach(function () {
      setToday(this.owner, new Date(2027, 1, 28, 23, 59, 59, 999));
    });

    test('the page says submission is not open and the button is disabled', async function (assert) {
      await visit('/award');

      assert.dom('.page-notice').hasText('Submission is not open yet.');
      assert.dom(SUBMIT_BUTTON).hasText('Submit now');
      assert.dom(SUBMIT_BUTTON).hasAttribute('aria-disabled', 'true');
      assert.dom(SUBMIT_BUTTON).doesNotHaveAttribute('href');
    });

    test('the tile is active and says when submission opens', async function (assert) {
      await visit('/');

      assert.dom(awardTile()).hasClass('home-tile-active');
      assert.dom('.home-tile-date', awardTile()).hasText('Submission open on 1 March 2027');
      assert.dom('.home-tile-badge', awardTile()).doesNotExist();
    });
  });

  module('from 1 March 2027 (submission is open)', function () {
    test('the page has an enabled button and no notice', async function (assert) {
      setToday(this.owner, new Date(2027, 2, 1, 0, 0, 0, 0));
      await visit('/award');

      assert.dom('.page-notice').doesNotExist();
      assert.dom(SUBMIT_BUTTON).hasText('Submit now');
      assert.dom(SUBMIT_BUTTON).doesNotHaveAttribute('aria-disabled');
      assert.dom(SUBMIT_BUTTON).hasAttribute('href', SUBMISSION_URL);
    });

    test('the button is still enabled on 5 July 2027', async function (assert) {
      setToday(this.owner, new Date(2027, 6, 5, 23, 59, 59, 999));
      await visit('/award');

      assert.dom('.page-notice').doesNotExist();
      assert.dom(SUBMIT_BUTTON).hasAttribute('href', SUBMISSION_URL);
    });

    test('the tile shows the submission deadline', async function (assert) {
      setToday(this.owner, new Date(2027, 2, 1, 0, 0, 0, 0));
      await visit('/');

      assert.dom('.home-tile-date', awardTile()).hasText('Submission deadline: 5 July 2027');
    });

    test('the tile still shows the submission deadline on 5 July 2027', async function (assert) {
      setToday(this.owner, new Date(2027, 6, 5, 23, 59, 59, 999));
      await visit('/');

      assert.dom('.home-tile-date', awardTile()).hasText('Submission deadline: 5 July 2027');
    });
  });

  module('from 6 July 2027 (submission is closed)', function (hooks) {
    hooks.beforeEach(function () {
      setToday(this.owner, new Date(2027, 6, 6, 0, 0, 0, 0));
    });

    test('the page says submission is closed and has no button', async function (assert) {
      await visit('/award');

      assert.dom('.page-notice').hasText('Submission is closed.');
      assert.dom(SUBMIT_BUTTON).doesNotExist();
    });

    test('the tile says submission is closed', async function (assert) {
      await visit('/');

      assert.dom(awardTile()).hasClass('home-tile-active');
      assert.dom('.home-tile-date', awardTile()).hasText('Submission is closed');
    });
  });
});
