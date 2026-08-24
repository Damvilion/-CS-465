const navigation = [
  { label: 'Travel', href: '/travel', active: true },
  { label: 'News', href: '/news.html' },
  { label: 'Reservations', href: '#reservations' },
  { label: 'Admin', href: '#admin' },
  { label: 'Checkout', href: '#checkout' },
  { label: 'Login', href: '#login' },
];

function tripsApiUrl(req) {
  const configuredApiUrl = process.env.API_BASE_URL?.replace(/\/$/, '');
  if (configuredApiUrl) {
    return `${configuredApiUrl}/trips`;
  }

  const port = req.socket?.localPort || process.env.PORT || 3000;
  return `http://127.0.0.1:${port}/api/trips`;
}

function createTravelController(fetchTrips) {
  async function travel(req, res, next) {
    try {
      const response = await fetchTrips(tripsApiUrl(req));

      if (!response.ok) {
        throw new Error(`Trips API request failed with HTTP ${response.status}`);
      }

      const trips = await response.json();
      return res.render('travel', {
        title: 'Travlr Getaways | Travel Packages',
        navigation,
        heading: 'Available Travel Packages',
        tabs: [
          { label: 'Beaches (5)', active: true },
          { label: 'Cruises (4)' },
          { label: 'Mountains (6)' },
        ],
        trips,
      });
    } catch (error) {
      return next(error);
    }
  }

  return { travel };
}

module.exports = {
  ...createTravelController(fetch),
  createTravelController,
};
