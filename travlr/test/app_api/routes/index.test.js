const assert = require('node:assert/strict');
const test = require('node:test');
const express = require('express');

function loadRouterFactory() {
  try {
    const factory = require('../../../app_api/routes').createTripsRouter;
    assert.equal(typeof factory, 'function', 'Trips API router factory must exist');
    return factory;
  } catch (error) {
    assert.fail(`Trips API router factory must be loadable: ${error.message}`);
  }
}

async function startApi(controllers) {
  const app = express();
  app.use('/api', loadRouterFactory()(controllers));

  const server = await new Promise((resolve) => {
    const listeningServer = app.listen(0, '127.0.0.1', () => resolve(listeningServer));
  });
  const { port } = server.address();

  return {
    baseUrl: `http://127.0.0.1:${port}`,
    close: () => new Promise((resolve) => server.close(resolve)),
  };
}

test('GET /api/trips uses the trips list controller', async (t) => {
  const controllers = {
    tripsList(req, res) {
      return res.status(200).json([{ code: 'GALR210214' }]);
    },
    tripsFindByCode(req, res) {
      return res.status(200).json({ code: req.params.tripCode });
    },
  };
  const api = await startApi(controllers);
  t.after(api.close);

  const response = await fetch(`${api.baseUrl}/api/trips`);

  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), [{ code: 'GALR210214' }]);
});

test('GET /api/trips/:tripCode passes the code to the individual controller', async (t) => {
  const controllers = {
    tripsList(req, res) {
      return res.status(200).json([]);
    },
    tripsFindByCode(req, res) {
      return res.status(200).json({ code: req.params.tripCode });
    },
  };
  const api = await startApi(controllers);
  t.after(api.close);

  const response = await fetch(`${api.baseUrl}/api/trips/DAAY`);

  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { code: 'DAAY' });
});

test('unknown API routes return a JSON 404 response', async (t) => {
  const controllers = {
    tripsList(req, res) {
      return res.status(200).json([]);
    },
    tripsFindByCode(req, res) {
      return res.status(200).json({ code: req.params.tripCode });
    },
  };
  const api = await startApi(controllers);
  t.after(api.close);

  const response = await fetch(`${api.baseUrl}/api/not-an-endpoint`);

  assert.equal(response.status, 404);
  assert.match(response.headers.get('content-type'), /^application\/json/);
  assert.equal(typeof (await response.json()).message, 'string');
});
