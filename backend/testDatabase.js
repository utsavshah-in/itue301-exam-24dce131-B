require("dotenv").config({
  path: "../.env"
});

const mongoose = require("mongoose");
const Patient = require("./models/Patient");

async function testDatabase() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB connected");

    const patient = await Patient.create({
      name: "Test Patient",
      email: "testpatient@example.com",
      phone: "9876543210",
      bloodGroup: "A+",
      age: 25
    });

    console.log("Patient created successfully:");
    console.log(patient);

    await mongoose.disconnect();
  } catch (error) {
    console.error("Database operation failed:", error.message);
  }
}

testDatabase();