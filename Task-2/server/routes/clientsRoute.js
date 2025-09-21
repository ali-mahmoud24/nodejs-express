const express = require('express');

const clientsController = require('../controllers/clientsController');

const router = express.Router();

router.get('/clients', (req, res) => {
  return clientsController.getClients(req, res);
});

router.post('/welcome.html', (req, res) => {
  return clientsController.createClient(req, res);
});

router.param('id', (req, res, next, id) => {
  req.clientId = id;
  next();
});

router.put('/clients/:id', (req, res) => {
  return clientsController.updateClient(req, res);
});

router.delete('/clients/:id', (req, res) => {
  return clientsController.deleteClient(req, res);
});

module.exports = router;
