const assert = require('node:assert/strict');
const test = require('node:test');

const sampleTrip = {
  code: 'DAWR210315',
  name: "Dawson's Reef",
  length: '4 nights / 5 days',
  start: new Date('2021-03-15T08:00:00Z'),
  resort: 'Blue Lagoon, 4 stars',
  perPerson: '1199.00',
  image: 'reef2.jpg',
  description: '<p>Dawson\'s Reef</p>',
};

function loadControllerFactory() {
  try {
    return require('../../../app_api/controllers/trips').createTripsController;
  } catch (error) {
    assert.fail(`Trip API controller must be loadable: ${error.message}`);
  }
}

function createResponse() {
  return {
    statusCode: 200,
    body: undefined,
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(body) {
      this.body = body;
      return this;
    },
  };
}

test('tripsList returns all trips as JSON with HTTP 200', async () => {
  const createTripsController = loadControllerFactory();
  const Trip = { find: async () => [sampleTrip] };
  const res = createResponse();

  await createTripsController(Trip).tripsList({}, res);

  assert.equal(res.statusCode, 200);
  assert.deepEqual(res.body, [sampleTrip]);
});

test('tripsList returns JSON with HTTP 404 when there are no trips', async () => {
  const createTripsController = loadControllerFactory();
  const Trip = { find: async () => [] };
  const res = createResponse();

  await createTripsController(Trip).tripsList({}, res);

  assert.equal(res.statusCode, 404);
  assert.equal(typeof res.body.message, 'string');
});

test('tripsList returns JSON with HTTP 500 when the query fails', async () => {
  const createTripsController = loadControllerFactory();
  const Trip = {
    find: async () => {
      throw new Error('database unavailable');
    },
  };
  const res = createResponse();

  await createTripsController(Trip).tripsList({}, res);

  assert.equal(res.statusCode, 500);
  assert.equal(typeof res.body.message, 'string');
});

test('tripsFindByCode returns the trip matching req.params.tripCode', async () => {
  const createTripsController = loadControllerFactory();
  const Trip = {
    findOne: async (query) => (query.code === sampleTrip.code ? sampleTrip : null),
  };
  const req = { params: { tripCode: sampleTrip.code } };
  const res = createResponse();

  await createTripsController(Trip).tripsFindByCode(req, res);

  assert.equal(res.statusCode, 200);
  assert.deepEqual(res.body, sampleTrip);
});

test('tripsFindByCode returns JSON with HTTP 400 for a blank trip code', async () => {
  const createTripsController = loadControllerFactory();
  const Trip = { findOne: async () => sampleTrip };
  const req = { params: { tripCode: '   ' } };
  const res = createResponse();

  await createTripsController(Trip).tripsFindByCode(req, res);

  assert.equal(res.statusCode, 400);
  assert.equal(typeof res.body.message, 'string');
});

test('tripsFindByCode returns JSON with HTTP 404 when no trip matches', async () => {
  const createTripsController = loadControllerFactory();
  const Trip = { findOne: async () => null };
  const req = { params: { tripCode: 'THIS_CODE_DOES_NOT_EXIST' } };
  const res = createResponse();

  await createTripsController(Trip).tripsFindByCode(req, res);

  assert.equal(res.statusCode, 404);
  assert.equal(typeof res.body.message, 'string');
});

test('tripsFindByCode returns JSON with HTTP 500 when the query fails', async () => {
  const createTripsController = loadControllerFactory();
  const Trip = {
    findOne: async () => {
      throw new Error('database unavailable');
    },
  };
  const req = { params: { tripCode: sampleTrip.code } };
  const res = createResponse();

  await createTripsController(Trip).tripsFindByCode(req, res);

  assert.equal(res.statusCode, 500);
  assert.equal(typeof res.body.message, 'string');
});
