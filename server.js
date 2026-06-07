const express = require("express");
const app = express();
require("dotenv").config(); // Load environment variables from .env file

const port = process.env.PORT || 3000; // Use the PORT environment variable or default to 3000
const db = require("./db"); // Import the database connection



const bodyParser = require("body-parser");
app.use(bodyParser.json()); // Middleware to parse JSON request bodies

//Import the router files
const studentRoutes = require("./routes/studentRoutes");

//use the router
app.use("/student", studentRoutes);

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
