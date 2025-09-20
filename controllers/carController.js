const Car = require('../models/carModel');
  
exports.getCars = async (req, res) => {
    try {
        const cars = await Car.find().sort({ createdAt: -1 });
        res.status(200).json(cars);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Failed to fetch cars', error: err.message });
    }
};

exports.createCar = async (req, res) => {
    try {
      const newCar = await Car.create(req.body); 
      res.status(201).json(newCar); 
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: 'Failed to create a new car', error: err.message });
    }
  };
  
  