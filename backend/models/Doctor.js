const mongoose = require("mongoose");

const doctorSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },

  email: {
    type: String
  },

  specialisation: {
    type: String,
    required: true
  },

  available: {
    type: Boolean,
    default: true
  }
});

const Doctor = mongoose.model("Doctor", doctorSchema);

module.exports = Doctor;