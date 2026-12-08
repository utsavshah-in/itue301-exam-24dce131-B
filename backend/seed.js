require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const Doctor = require('./models/Doctor');
const User = require('./models/User');

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB for seeding');

    const existingDoctors = await Doctor.countDocuments();
    if (existingDoctors === 0) {
      await Doctor.insertMany([
        {
          name: 'Dr. Aarav Mehta',
          specialization: 'Cardiology',
          consultationFee: 500,
          isAvailable: true,
        },
        {
          name: 'Dr. Priya Sharma',
          specialization: 'Dermatology',
          consultationFee: 400,
          isAvailable: true,
        },
        {
          name: 'Dr. Rohan Patel',
          specialization: 'Orthopedics',
          consultationFee: 600,
          isAvailable: false,
        },
      ]);
      console.log('Seeded 3 doctors (1 unavailable)');
    } else {
      console.log('Doctors already exist, skipping doctor seed');
    }

    const doctorEmail = 'doctor@medislot.com';
    const existingDoctorUser = await User.findOne({ email: doctorEmail });
    if (!existingDoctorUser) {
      const hashedPassword = await bcrypt.hash('doctor123', 10);
      await User.create({
        name: 'Dr. Aarav Mehta',
        email: doctorEmail,
        password: hashedPassword,
        phone: '9876543210',
        role: 'doctor',
      });
      console.log('Seeded doctor account: doctor@medislot.com / doctor123');
    }

    const patientEmail = 'patient@medislot.com';
    const existingPatientUser = await User.findOne({ email: patientEmail });
    if (!existingPatientUser) {
      const hashedPassword = await bcrypt.hash('patient123', 10);
      await User.create({
        name: 'Aarohi Desai',
        email: patientEmail,
        password: hashedPassword,
        phone: '9876501234',
        role: 'patient',
      });
      console.log('Seeded patient account: patient@medislot.com / patient123');
    }

    await mongoose.disconnect();
    console.log('Seeding complete');
    process.exit(0);
  } catch (error) {
    console.error('Seed error:', error.message);
    process.exit(1);
  }
}

seed();
