const express = require('express');
const NodeCache = require('node-cache');
const Doctor = require('../models/Doctor');
const authGuard = require('../middleware/authGuard');
const authorize = require('../middleware/authorize');

const router = express.Router();
const doctorCache = new NodeCache({ stdTTL: 60 });
const DOCTORS_CACHE_KEY = 'doctors:all';

// GET /api/v1/doctors
router.get('/', async (req, res, next) => {
  try {
    const cachedDoctors = doctorCache.get(DOCTORS_CACHE_KEY);
    if (cachedDoctors) {
      res.set('X-Cache', 'HIT');
      return res.status(200).json({ success: true, data: cachedDoctors });
    }

    const doctors = await Doctor.find().lean();
    doctorCache.set(DOCTORS_CACHE_KEY, doctors);
    res.set('X-Cache', 'MISS');
    res.status(200).json({ success: true, data: doctors });
  } catch (err) {
    next(err);
  }
});

// PATCH /api/v1/doctors/:id (Doctor only: toggle isAvailable and invalidate cache)
router.patch('/:id', authGuard, authorize('doctor'), async (req, res, next) => {
  try {
    const doctor = await Doctor.findById(req.params.id);
    if (!doctor) {
      return res.status(404).json({ success: false, message: 'Doctor not found' });
    }

    doctor.isAvailable = !doctor.isAvailable;
    await doctor.save();

    doctorCache.del(DOCTORS_CACHE_KEY);

    res.status(200).json({ success: true, data: doctor });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
