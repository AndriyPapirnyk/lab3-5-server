const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
dotenv.config();
const app = express();
const carRoutes = require('./routes/carRoutes');

app.use(express.json());
app.use(cors());

// mongodb connection
const connectDB = async () => {
    try {
      await mongoose.connect(process.env.MONGODB_URL);
      console.log(`Conneted to mongodb`);
    } catch (error) {
      console.error(`Error: ${error.message}`);
    }
};

connectDB();

app.use('/api', carRoutes);

const PORT = 8000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});