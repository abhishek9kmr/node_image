const express = require("express");
const router = express.Router();
const Student = require("../models/student");
const multer = require("multer");


//setup multer to store files in uploads folder
/*const storage = multer.diskStorage({
  destination: (req, file, cb)=>{
    cb(null, "uploads/");
  },
  filename: (req, file, cb)=> {
    const suffix = Date.now();
    cb(null, suffix + "-" + file.originalname);
  },
});
*/

//Configure multer to store files in memory as Buffer
const storage = multer.memoryStorage();
const upload = multer({ storage });

//Route to create a new student
router.post("/create", upload.single("photo"), async (req, res) => {
  try {
    const { name, age, email, phone, address } = req.body;
    //const photopath = req.file ? req.file.path : null;
    const photoBase64 = req.file ? req.file.buffer.toString('base64'): null;

    //Create student record with Base64-encoded image
    const newStudent = new Student({
      name,
      age,
      email,
      phone,
      address,
      photo: photoBase64
    });
    await newStudent.save();
    res
      .status(201)
      .json({ message: "Student created successfully", student: newStudent });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

module.exports = router;
