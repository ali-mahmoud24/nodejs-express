const path = require('path');
const express = require('express');

const router = express.Router();

//--------------------------HTML Pages----------------------------------
router.get('/', (req, res) => {
  const fullPath = path.join(__dirname, '../../client/pages/main.html');
  res.sendFile(fullPath);
});

router.get('/main.html', (req, res) => {
  const fullPath = path.join(__dirname, '../../client/pages/main.html');
  res.sendFile(fullPath);
});

router.get('/welcome.html', (req, res) => {
  const fullPath = path.join(__dirname, '../../client/pages/welcome.html');
  res.sendFile(fullPath);
});
router.get('/not-found.html', (req, res) => {
  const fullPath = path.join(__dirname, '../../client/pages/not-found.html');
  res.sendFile(fullPath);
});
//--------------------------HTML Pages----------------------------------

//--------------------------CSS Styles----------------------------------

router.get('/styles/main.css', (req, res) => {
  const fullPath = path.join(__dirname, '../../client/styles/main.css');
  res.sendFile(fullPath);
});
router.get('/styles/welcome.css', (req, res) => {
  const fullPath = path.join(__dirname, '../../client/styles/welcome.css');
  res.sendFile(fullPath);
});
router.get('/styles/not-found.css', (req, res) => {
  const fullPath = path.join(__dirname, '../../client/styles/not-found.css');
  res.sendFile(fullPath);
});
//--------------------------CSS Styles----------------------------------

//--------------------------JavaScript Files----------------------------------

router.get('/scripts/script.js', (req, res) => {
  const fullPath = path.join(__dirname, '../../client/scripts/script.js');
  res.sendFile(fullPath);
});

router.get('/scripts/main-validation.js', (req, res) => {
  const fullPath = path.join(
    __dirname,
    '../../client/scripts/main-validation.js'
  );
  res.sendFile(fullPath);
});

router.get('/scripts/welcome-validation.js', (req, res) => {
  const fullPath = path.join(
    __dirname,
    '../../client/scripts/welcome-validation.js'
  );
  res.sendFile(fullPath);
});
//--------------------------JavaScript Files----------------------------------

//--------------------------favicon ----------------------------------

router.get('/icons/favicon.ico', (req, res) => {
  const fullPath = path.join(__dirname, '../../client/icons/favicon.ico');
  res.sendFile(fullPath);
});
//--------------------------favicon ----------------------------------

module.exports = router;
