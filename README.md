# Hospital Appointment System

ITUE301 — Advanced Web Development Frameworks

Set A — Hospital Appointment System

## Project Overview

MedCare Plus is a Hospital Appointment System developed using:

- React
- Express.js
- MongoDB
- Mongoose

The system provides basic functionality for managing doctors, patients, and appointments.

## Project Structure

```text
itue301-exam-24dce131-B/
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── AppointmentCard.jsx
│   │   │   └── Navbar.jsx
│   │   │
│   │   ├── pages/
│   │   │   ├── HomePage.jsx
│   │   │   ├── DoctorsPage.jsx
│   │   │   └── BookingPage.jsx
│   │   │
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   └── package.json
│
├── backend/
│   ├── models/
│   │   ├── Patient.js
│   │   ├── Doctor.js
│   │   └── Appointment.js
│   │
│   ├── server.js
│   ├── testDatabase.js
│   └── package.json
│
├── .env.example
├── .gitignore
└── README.md