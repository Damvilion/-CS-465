const assert = require('node:assert/strict');
const { once } = require('node:events');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');

const app = require('../app');
const projectRoot = path.join(__dirname, '..');
const tripsPath = path.join(projectRoot, 'data', 'trips.json');
const travelController = require('../app_server/controllers/travel');

const expectedTrips = [
  {
    id: 'B0101',
    name: 'Cancun',
    length: '4 nights / 5 days',
    start: 'February 14, 2021',
    resort: 'Emerald Bay, 3-stars',
    price: '$799.00',
  },
  {
    id: 'B0103',
    name: 'Barbados',
    length: '5 nights / 6 days',
    start: 'February 28, 2021',
    resort: 'Castaway Cove, 4-stars',
    price: '$1,299.00',
  },
  {
    id: 'B0401',
    name: 'Panama City',
    length: '4 nights / 5 days',
    start: 'March 21, 2021',
    resort: 'Sunseeker Surf, 4-stars',
    price: '$1,199.00',
  },
  {
    id: 'B0701',
    name: 'Tahiti',
    length: '6 nights / 7 days',
    start: 'March 28, 2021',
    resort: 'Hedonist Heaven, 5-stars',
    price: '$1,799.00',
  },
  {
    id: 'B0901',
    name: 'French Riviera',
    length: '5 nights / 6 days',
    start: 'April 11, 2021',
    resort: 'Chateau Royal, 5-stars',
    price: '$2,499.00',
  },
];

let baseUrl;
let server;

test.before(async () => {
  server = app.listen(0, '127.0.0.1');
  await once(server, 'listening');
  baseUrl = `http://127.0.0.1:${server.address().port}`;
});

test.after(async () => {
  server.close();
  await once(server, 'close');
});

test('trips.json contains the five existing travel packages', () => {
  const trips = JSON.parse(fs.readFileSync(tripsPath, 'utf8'));

  assert.deepEqual(trips, expectedTrips);
});

test('travel controller loads the trip records from JSON', () => {
  assert.deepEqual(travelController.loadTrips(), expectedTrips);
});

test('homepage renders successfully', async () => {
  const response = await fetch(`${baseUrl}/`);
  const body = await response.text();

  assert.equal(response.status, 200);
  assert.match(body, /Explore the world with Travlr Getaways/);
});

test('travel page renders every JSON-backed trip through Handlebars', async () => {
  const response = await fetch(`${baseUrl}/travel`);
  const body = await response.text();

  assert.equal(response.status, 200);
  for (const trip of expectedTrips) {
    for (const value of Object.values(trip)) {
      assert.ok(body.includes(value), `expected rendered page to include ${value}`);
    }
  }
  assert.doesNotMatch(body, /{{[^}]+}}/);
});

test('rendered CSS and image assets are available', async () => {
  const pageBodies = await Promise.all(
    ['/', '/travel'].map(async (route) => {
      const response = await fetch(`${baseUrl}${route}`);
      assert.equal(response.status, 200);
      return response.text();
    }),
  );
  const imagePaths = new Set(
    pageBodies.flatMap((body) =>
      [...body.matchAll(/<img[^>]+src="([^"]+)"/g)].map((match) => match[1]),
    ),
  );

  for (const assetPath of ['/css/style.css', ...imagePaths]) {
    const response = await fetch(`${baseUrl}${assetPath}`);
    assert.equal(response.status, 200, `expected ${assetPath} to load`);
  }
});
