const navigation = [
  { label: 'Travel', href: '/travel', active: true },
  { label: 'News', href: '/news.html' },
  { label: 'Reservations', href: '#reservations' },
  { label: 'Admin', href: '#admin' },
  { label: 'Checkout', href: '#checkout' },
  { label: 'Login', href: '#login' },
];

const beachTrips = [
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
    trips: beachTrips,
  });
}

module.exports = {
  travel,
};
