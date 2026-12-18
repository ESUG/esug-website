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
        company('Base.golf', { lat: -38.5796, lon: -58.7233 }),
      ],
      map,
    );

    assert.deepEqual(
      dots.map((dot) => dot.label),
      ['ApptiveGrid GmbH, Zweidenker GmbH', 'Base.golf'],
    );
  });

  test('it places companies without a location by the fallback locations, and lists those it cannot place', function (assert) {
    const { dots, elsewhere } = companyMapDots(
      [
        company('Base.golf', { lat: -38.5796, lon: -58.7233 }),
        company('MetaCase', null),
        company('Nowhere', null),
        company('South Pole', { lat: -89, lon: 0 }),
      ],
      map,
      { MetaCase: { lat: 62.2426, lon: 25.7473 }, 'Base.golf': { lat: 0, lon: 0 } },
    );

    assert.deepEqual(
      dots.map((dot) => dot.label),
      ['Base.golf', 'MetaCase'],
    );
    assert.strictEqual(dots[0].x, mapPosition({ lat: -38.5796, lon: -58.7233 }, map).x, 'its own location wins');
    assert.deepEqual(
      elsewhere.map((c) => c.name),
      ['Nowhere', 'South Pole'],
    );
  });

  test('it gives each card an id made from the company name', function (assert) {
    assert.strictEqual(companyCardId('The Hokus Platform SàRL'), 'company-the-hokus-platform-sarl');
    assert.strictEqual(companyCardId('Base.golf'), 'company-base-golf');
  });
});
