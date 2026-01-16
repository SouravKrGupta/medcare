const mongoose = require("mongoose");
const colors = require("colors");

const connectDB = async () => {
   try {
    if (!process.env.MONGO_URI) {
      throw new Error("MONGO_URI environment variable not set");
    }

    await mongoose.connect(process.env.MONGO_URI);

    console.log(`connecting to database on ${mongoose.connection.host}`.bgCyan.white);
  } catch (error) {
    console.error(`Error connecting to database: ${error}`.bgRed);
    process.exit(1); 
  }
};

module.exports = connectDB;
