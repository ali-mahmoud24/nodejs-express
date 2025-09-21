const path = require('path');
const clientService = require('../service/clientsService');
const ApiError = require('../utils/apiError');

const { loadFile } = require('../utils/file');

async function getClients(req, res) {
  try {
    const clients = await clientService.getAllClients();
    return res.status(200).json({ clients });
  } catch (err) {
    return next(new ApiError('Failed to fetch clients', 500));
  }
}

async function createClient(req, res) {
  try {
    const { name, mobile, email, address } = req.body;
    const newClient = {
      name,
      mobile,
      email,
      address,
    };

    const saved = await clientService.addClient(newClient);

    const fullPath = path.join(__dirname, '../../client/pages/welcome.html');

    let welcomeHtml = await loadFile(fullPath);

    welcomeHtml = welcomeHtml
      .replaceAll('{name}', saved.name)
      .replace('{mobile}', saved.mobile)
      .replace('{email}', saved.email)
      .replace('{address}', saved.address);

    return res.send(welcomeHtml);
  } catch (err) {
    return next(new ApiError('Failed to add client', 500));
  }
}

async function updateClient(req, res) {
  const id = req.clientId;

  try {
    const updatedClient = await clientService.updateClient(id, req.body);

    if (!updatedClient) {
      return next(new ApiError('Client not found', 404));
    }

    return res.status(200).json({ data: updatedClient });
  } catch (err) {
    return next(new ApiError('Failed to update client', 500));
  }
}

async function deleteClient(req, res) {
  const id = req.clientId;
  try {
    const deleted = await clientService.deleteClient(id);
    if (!deleted) {
      return next(new ApiError('Client not found', 404));
    }

    return res.status(200).json({ success: true });
  } catch (err) {
    return next(new ApiError('Failed to delete client', 500));
  }
}

module.exports = { getClients, createClient, updateClient, deleteClient };
