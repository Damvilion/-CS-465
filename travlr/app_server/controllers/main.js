const navigation = [
  { label: 'Travel', href: '/travel' },
  { label: 'News', href: '/news.html' },
  { label: 'Reservations', href: '#reservations' },
  { label: 'Admin', href: '#admin' },
  { label: 'Checkout', href: '#checkout' },
  { label: 'Login', href: '#login' },
];

function index(req, res) {
  res.render('index', {
    title: 'Travlr Getaways | Travel Booking',
    navigation,
    headline: 'Explore the world with Travlr Getaways',
    introduction:
      'Discover destination packages created for beach lovers, cruise fans, and mountain explorers. Start planning your next escape today.',
  });
}

module.exports = {
  index,
};
