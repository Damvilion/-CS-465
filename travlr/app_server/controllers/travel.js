const fs = require('node:fs');
const path = require('node:path');

const navigation = [
  { label: 'Travel', href: '/travel', active: true },
  { label: 'News', href: '/news.html' },
  { label: 'Reservations', href: '#reservations' },
  { label: 'Admin', href: '#admin' },
  { label: 'Checkout', href: '#checkout' },
  { label: 'Login', href: '#login' },
];

const tripsPath = path.join(__dirname, '..', '..', 'data', 'trips.json');

function loadTrips() {
  return JSON.parse(fs.readFileSync(tripsPath, 'utf8'));
}

function travel(req, res) {
  res.render('travel', {
    title: 'Travlr Getaways | Travel Packages',
    navigation,
    heading: 'Available Travel Packages',
    tabs: [
      { label: 'Beaches (5)', active: true },
      { label: 'Cruises (4)' },
      { label: 'Mountains (6)' },
    ],
    trips: loadTrips(),
  });
}

module.exports = {
  loadTrips,
  travel,
};
