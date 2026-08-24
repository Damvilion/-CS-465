const express = require('express');
const tripsController = require('../controllers/trips');

function createTripsRouter(controllers) {
  const router = express.Router();

  router.get('/trips', controllers.tripsList);
  router.get('/trips/:tripCode', controllers.tripsFindByCode);
  router.use((req, res) => {
    res.status(404).json({ message: 'API endpoint not found' });
  });

  return router;
}

module.exports = createTripsRouter(tripsController);
module.exports.createTripsRouter = createTripsRouter;
