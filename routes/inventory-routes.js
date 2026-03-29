const express = require('express');
const router = express.Router();
const inventoryController = require('../controllers/inventoryController');

// Management view
router.get('/management', inventoryController.showManagement);

// Add classification
router.post('/add-classification', inventoryController.addClassification);

// Add vehicle
router.post('/add-vehicle', inventoryController.addVehicle);

module.exports = router;