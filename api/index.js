const express = require("express");
const bodyParser = require("body-parser");
const mongoose = require("mongoose");
const crypto = require("crypto");
const nodemailer = require("nodemailer");
const cors = require("cors");

const app = express();
const port = 8000;

app.use(cors());
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());

mongoose
  .connect("mongodb+srv://jaisrinu:jais@cluster0.cg5rddx.mongodb.net/")
  .then(() => {
    console.log("Connected to MongoDB");
    app.listen(port, () => {
      console.log("Server is running on port 8000");
    });
  })
  .catch((err) => console.log("Error connecting the database:", err));

const User = require("./models/user");

// Function to send verification email
const sendVerificationEmail = async (email, verificationToken) => {
  const transporter = nodemailer.createTransport({  // Fixed: createTransporter -> createTransport
    service: "gmail",
    auth: {
      user: "itsj7686@gmail.com",
      pass: "eagsrdyptpktorcz",
    }
  });

  const mailOptions = {
    from: "itsj7686@gmail.com",  // Fixed: Use actual sender email to avoid rejection
    to: email,
    subject: "Email Verification",
    text: `Please click the following link to verify your email: http://localhost:8000/verify/${verificationToken}`
  };

  // Send the email
  try {
    await transporter.sendMail(mailOptions);
  } catch (error) {
    console.log("Error sending verification email", error);
    throw error;  // Re-throw to allow caller (register) to handle failure
  }
};

app.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "Email already registered" });
    }

    // Create new user
    const newUser = new User({ email, name, password });

    newUser.verificationToken = crypto.randomBytes(20).toString("hex");
    // Save user to DB
    await newUser.save();

    await sendVerificationEmail(newUser.email, newUser.verificationToken);
    return res.status(200).json({ message: "Registration successful. Please verify email." });
  } catch (error) {
    console.log("error registering user", error);
    res.status(500).json({ message: "Registration failed" });
  }
});

// Endpoint to verify the email
app.get("/verify/:token", async (req, res) => {
  try {
    const token = req.params.token;
    const user = await User.findOne({ verificationToken: token });
    if (!user) {
      return res.status(404).json({ message: "Invalid verification token" });
    }

    // Mark the user as verified
    user.verified = true;
    user.verificationToken = undefined;
    await user.save();

    res.status(200).json({ message: "Email verified successfully" });
  } catch (error) {
    res.status(500).json({ message: "Email Verification failed" });
  }
});