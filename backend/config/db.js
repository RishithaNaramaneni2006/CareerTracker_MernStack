const mongoose = require('mongoose');

// Connect to MongoDB; stop the server if it fails
async function connectDB() {
  try {
    await mongoose.connect(process.env.MONGO_URI, { dbName: 'careertrack' });
    console.log('MongoDB connected');
  } catch (error) {
    console.error('MongoDB connection failed:', error.message);
    process.exit(1);
  }
}

module.exports = connectDB;
