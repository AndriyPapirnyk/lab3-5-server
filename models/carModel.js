const mongoose = require('mongoose');

const carSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, trim: true },
    price: { type: Number, required: true, min: 0 },
    type: { type: String, required: true, enum: ['sedan','hatchback','suv','crossover','coupe','convertible','wagon','pickup','van','minivan','sports','luxury'], default: 'sedan' },
    imageUrl: { type: String, required: true },
  },
  { timestamps: true } 
);

module.exports = mongoose.model('Car', carSchema);
