const path = require('path');

const express = require('express');
const router = express.Router();

const staticRouter = require('./staticRoute');
const clientsRouter = require('./clientsRoute');

router.use('/', staticRouter);
router.use('/', clientsRouter);

router.all('*not', (req, res) => {
  const fullPath = path.join(__dirname, '../../client/pages/not-found.html');
  res.status(404).sendFile(fullPath);
});

module.exports = router;
