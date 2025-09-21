const express = require('express');

const clientsController = require('../controllers/clientsController');

const router = express.Router();

router.get('/clients', (req, res) => {
  return clientsController.getClients(req, res);
});

router.post('/welcome.html', (req, res) => {
  return clientsController.createClient(req, res);
});

router.put('/clients/:id', (req, res) => {
  return clientsController.updateClient(req, res);
});

router.delete('/clients/:id', (req, res) => {
  return clientsController.deleteClient(req, res);
});

module.exports = router;

// async function handleClients(req, res) {
//   if (req.method === 'GET' && req.url === '/clients') {
//     return clientsController.getClients(req, res);
//   }

//   if (req.method === 'POST' && req.url === '/welcome.html') {
//     let body = '';
//     req.on('data', (chunk) => (body += chunk));
//     req.on('end', () => clientsController.createClient(req, res, body));
//     return;
//   }

//   if (req.method === 'PUT' && req.url.startsWith('/clients/')) {
//     const id = req.url.split('/')[2];
//     let body = '';
//     req.on('data', (chunk) => (body += chunk));
//     req.on('end', () => clientsController.updateClient(req, res, id, body));
//     return;
//   }

//   if (req.method === 'DELETE' && req.url.startsWith('/clients/')) {
//     const id = req.url.split('/')[2];
//     return clientsController.deleteClient(req, res, id);
//   }

//   return false; // not handled
// }

// module.exports = handleClients;
