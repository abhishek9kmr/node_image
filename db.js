//This file consist of database connection logic

const mongoose = require('mongoose');
require("dotenv").config();

//Define the connection MongoDB url

const mongoURL = process.env.MONGO_URL_LOCAL; // Use the MONGO_URL_LOCAL environment variable or default to local MongoDB

//Setup the connection to MongoDB
//This is depricated

// mongoose.connect(mongoURL, {
//   useNewUrlParser: true,
//   useUnifiedTopology: true
// });


// After (the correct, modern approach)
mongoose.connect(mongoURL);

//Get the default connection
const db = mongoose.connection;

//Define event listeners for the database connection
db.on('connected', () => {
  console.log('Connected to MongoDB successfully!');
});

db.on('error', (err) => {
  console.error('Error connecting to MongoDB:', err);
});

db.on('disconnected', () => {
  console.log('Disconnected from MongoDB');
});

//Export the database connection for use in other parts of the application
module.exports = db;