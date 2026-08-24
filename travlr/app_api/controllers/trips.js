const Trip = require('../models/travlr');

function createTripsController(TripModel) {
  async function tripsList(req, res) {
    try {
      const trips = await TripModel.find({});

      if (trips.length === 0) {
        return res.status(404).json({ message: 'No trips found' });
      }

      return res.status(200).json(trips);
    } catch (error) {
      return res.status(500).json({ message: 'Unable to retrieve trips' });
    }
  }

  async function tripsFindByCode(req, res) {
    const tripCode = req.params?.tripCode?.trim();

    if (!tripCode) {
      return res.status(400).json({ message: 'Trip code is required' });
    }

    try {
      const trip = await TripModel.findOne({ code: tripCode });

      if (!trip) {
        return res.status(404).json({ message: `Trip ${tripCode} not found` });
      }

      return res.status(200).json(trip);
    } catch (error) {
      return res.status(500).json({ message: 'Unable to retrieve trip' });
    }
  }

  return { tripsList, tripsFindByCode };
}

module.exports = {
  ...createTripsController(Trip),
  createTripsController,
};
