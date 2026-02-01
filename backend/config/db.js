const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    await mongoose.connect(
      'mongodb+srv://mustafaakdg13_db_user:Aa133413@pet-social-app-cluster.vqojpj4.mongodb.net/?appName=pet-social-app-cluster'
    );

    console.log('MongoDB connected successfully');
  } catch (error) {
    console.error('MongoDB connection failed:', error.message);
    process.exit(1);
  }
};

module.exports = connectDB;
