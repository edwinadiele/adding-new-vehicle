const inventoryModel = require('../models/inventory-model');

exports.showManagement = (req, res) => {
  res.render('inventory/management', { message: req.session.message });
};

exports.addClassification = async (req, res) => {
  try {
    const { classification_name } = req.body;
    if (!classification_name) {
      req.session.message = 'Classification name is required';
      return res.redirect('/inventory/management');
    }

    const result = await inventoryModel.insertClassification(classification_name);
    req.session.message = `Classification "${classification_name}" added successfully`;
    res.redirect('/inventory/management');
  } catch (err) {
    console.error(err);
    res.status(500).render('errors/500');
  }
};

exports.addVehicle = async (req, res) => {
  try {
    const {
      inv_make,
      inv_model,
      inv_year,
      inv_description,
      inv_image,
      inv_thumbnail,
      inv_price,
      inv_miles,
      classification_id
    } = req.body;

    // Server-side validation
    if (!inv_make || !inv_model || !inv_year || !classification_id) {
      req.session.message = 'All required fields must be filled';
      return res.render('inventory/add-vehicle', { sticky: req.body });
    }

    const result = await inventoryModel.insertVehicle(req.body);
    req.session.message = `Vehicle "${inv_make} ${inv_model}" added successfully`;
    res.redirect('/inventory/management');
  } catch (err) {
    console.error(err);
    res.status(500).render('errors/500');
  }
};