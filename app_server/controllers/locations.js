const homelist=(req, res) => {
  res.render('index', { title: 'Tammala Nihar(23EG107E58)' });
}
const locationInfo=(req, res) => {
  res.render('index', { title: 'Location Info' });
}
const addReview=(req, res) => {
  res.render('index', { title: 'addReview' });
}

module.exports = {
  homelist,
  locationInfo,
  addReview
};