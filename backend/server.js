require("dotenv").config({
  path: "../.env"
});

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const Patient = require("./models/Patient");
const Doctor = require("./models/Doctor");
const Appointment = require("./models/Appointment");

const app = express();

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected successfully");
  })
  .catch((error) => {
    console.error("MongoDB connection failed:", error.message);
  });

app.use(cors());
app.use(express.json());

const requestLogger = (req, res, next) => {
  console.log(
    `[${req.method}] ${req.path} [${new Date().toISOString()}]`
  );

  next();
};

app.use(requestLogger);

const doctors = [
  {
    id: 1,
    name: "Dr. Sharma",
    email: "sharma@medcare.com",
    specialisation: "Cardiology",
    available: true
  },
  {
    id: 2,
    name: "Dr. Patel",
    email: "patel@medcare.com",
    specialisation: "Neurology",
    available: true
  },
  {
    id: 3,
    name: "Dr. Mehta",
    email: "mehta@medcare.com",
    specialisation: "Orthopedics",
    available: false
  }
];

const appointments = [];

const PORT = 5000;

app.get("/", (req, res) => {
  res.json({
    message: "MedCare Plus API is running"
  });
});

app.get("/api/v1/appointments", (req, res) => {
  res.status(200).json(appointments);
});

app.post("/api/v1/appointments", (req, res) => {
  const appointment = {
    id: appointments.length + 1,
    ...req.body
  };

  appointments.push(appointment);

  res.status(201).json(appointment);
});

app.get("/api/v1/doctors", (req, res) => {
  res.status(200).json(doctors);
});

app.use((err, req, res, next) => {
  console.error(err.message);

  if (err.name === "ValidationError") {
    return res.status(400).json({
      success: false,
      message: "Validation failed",
      errors: Object.values(err.errors).map((error) => error.message)
    });
  }

  res.status(500).json({
    success: false,
    message: "Internal Server Error"
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

