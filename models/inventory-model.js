const pool = require('../db/connection');

exports.insertClassification = async (classification_name) => {
  const sql = 'INSERT INTO classifications (classification_name) VALUES ($1)';
  const values = [classification_name];
  const result = await pool.query(sql, values);
  return result;
};

exports.insertVehicle = async (vehicle) => {
  const sql = `INSERT INTO inventory
    (inv_make, inv_model, inv_year, inv_description, inv_image, inv_thumbnail, inv_price, inv_miles, classification_id)
    VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9)`;
  const values = [
    vehicle.inv_make,
    vehicle.inv_model,
    vehicle.inv_year,
    vehicle.inv_description,
    vehicle.inv_image,
    vehicle.inv_thumbnail,
    vehicle.inv_price,
    vehicle.inv_miles,
    vehicle.classification_id
  ];
  const result = await pool.query(sql, values);
  return result;
};