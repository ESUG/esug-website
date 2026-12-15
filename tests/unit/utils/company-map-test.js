import { module, test } from 'qunit';
import map from 'esug-2027-app/data/company-map';
import companyMapDots, { companyCardId, mapPosition } from 'esug-2027-app/utils/company-map';

function company(name, location) {
  return { name, url: null, dialects: [], logo: null, location };
}

module('Unit | Utility | company-map', function () {
  test('it places locations on the map, west to east and north to south', function (assert) {
    const oslo = mapPosition({ lat: 59.91, lon: 10.75 }, map);
    const brussels = mapPosition({ lat: 50.85, lon: 4.35 }, map);
    const vienna = mapPosition({ lat: 48.21, lon: 16.37 }, map);

    for (const { x, y } of [oslo, brussels, vienna]) {
      assert.true(x > 0, 'right of the west edge');
      assert.true(x < map.width, 'left of the east edge');
      assert.true(y > 0, 'below the north edge');
      assert.true(y < map.height, 'above the south edge');
    }
    assert.true(brussels.x < oslo.x, 'Brussels is west of Oslo');
    assert.true(oslo.x < vienna.x, 'Oslo is west of Vienna');
    assert.true(oslo.y < brussels.y, 'Oslo is north of Brussels');
    assert.true(brussels.y < vienna.y, 'Brussels is north of Vienna');
  });

  test('it merges companies in the same city into one dot', function (assert) {
    const { dots } = companyMapDots(
      [
        company('ApptiveGrid GmbH', { lat: 50.9389, lon: 6.9331 }),
        company('Zweidenker GmbH', { lat: 50.9349, lon: 6.935 }),
        company('Lifeware', { lat: 46.0168, lon: 8.9044 }),
      ],
      map,
    );

    assert.deepEqual(
      dots.map((dot) => dot.label),
      ['ApptiveGrid GmbH, Zweidenker GmbH', 'Lifeware'],
    );
  });

  test('it lists companies outside the map and leaves out those without a location', function (assert) {
    const { dots, elsewhere } = companyMapDots(
      [company('Base.golf', { lat: -38.5796, lon: -58.7233 }), company('Agistral', null)],
      map,
    );

    assert.strictEqual(dots.length, 0);
    assert.deepEqual(
      elsewhere.map((c) => c.name),
      ['Base.golf'],
    );
  });

  test('it gives each card an id made from the company name', function (assert) {
    assert.strictEqual(companyCardId('The Hokus Platform SàRL'), 'company-the-hokus-platform-sarl');
    assert.strictEqual(companyCardId('Base.golf'), 'company-base-golf');
  });
});
