const express = require('express');
const router = express.Router();
const customerController = require('../controller/customer.controller');

// Define routes

router.get('/customers', customerController.getAllUsers);
router.get('/customers/:id', customerController.getUserById);
router.post('/customers', customerController.addNewCustomer);
router.put('/customers/:id', customerController.updateCustomer);
router.delete('/customers/:id', customerController.deleteCustomer);

router.get('/policies',customerController.getAllPolicies);
router.get('/policies/:id',customerController.getPolicy);
router.post('/policies',customerController.addNewPolicy);
router.put('/policies/:id/cancel',customerController.cancelPolicy);

module.exports = router;