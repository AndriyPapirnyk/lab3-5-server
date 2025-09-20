const express = require('express');
const router = express.Router();
const carController = require('../controllers/carController');

router.get('/get-cars', carController.getCars);
router.post('/create-car', carController.createCar);

module.exports = router;
