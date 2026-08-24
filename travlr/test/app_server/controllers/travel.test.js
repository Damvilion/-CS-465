const assert = require('node:assert/strict');
const test = require('node:test');

const sampleTrips = [
  {
    code: 'GALR210214',
    name: 'Gale Reef',
    length: '4 nights / 5 days',
    start: '2021-02-14T08:00:00.000Z',
    resort: 'Emerald Bay, 3 stars',
    perPerson: '799.00',
    image: 'reef1.jpg',
    description: '<p>Gale Reef</p>',
  },
];

function loadControllerFactory() {
  try {
    const factory = require('../../../app_server/controllers/travel').createTravelController;
    assert.equal(typeof factory, 'function', 'Travel MVC controller factory must exist');
    return factory;
  } catch (error) {
    assert.fail(`Travel MVC controller factory must be loadable: ${error.message}`);
  }
}

test('travel retrieves trips from the REST API and renders the existing view', async () => {
  const createTravelController = loadControllerFactory();
  let requestedUrl;
  const fetchTrips = async (url) => {
    requestedUrl = url;
    return {
      ok: true,
      status: 200,
      json: async () => sampleTrips,
    };
  };
  const req = { socket: { localPort: 3210 } };
  const rendered = {};
  const res = {
    render(view, context) {
      rendered.view = view;
      rendered.context = context;
    },
  };

  await createTravelController(fetchTrips).travel(req, res, assert.fail);

  assert.equal(requestedUrl, 'http://127.0.0.1:3210/api/trips');
  assert.equal(rendered.view, 'travel');
  assert.deepEqual(rendered.context.trips, sampleTrips);
  assert.equal(rendered.context.heading, 'Available Travel Packages');
});

test('travel forwards a REST API failure to Express error handling', async () => {
  const createTravelController = loadControllerFactory();
  const fetchTrips = async () => ({
    ok: false,
    status: 500,
    json: async () => ({ message: 'Unable to retrieve trips' }),
  });
  const req = { socket: { localPort: 3210 } };
  let forwardedError;

  await createTravelController(fetchTrips).travel(req, {}, (error) => {
    forwardedError = error;
  });

  assert.match(forwardedError.message, /500/);
});
