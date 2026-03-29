function validateClassificationForm() {
  const name = document.forms['classificationForm']['classification_name'].value;
  if (!name) {
    alert('Please enter a classification name');
    return false;
  }
  return true;
}

function validateVehicleForm() {
  const make = document.forms['vehicleForm']['inv_make'].value;
  const model = document.forms['vehicleForm']['inv_model'].value;
  const year = document.forms['vehicleForm']['inv_year'].value;

  if (!make || !model || !year) {
    alert('Make, model, and year are required');
    return false;
  }
  return true;
}