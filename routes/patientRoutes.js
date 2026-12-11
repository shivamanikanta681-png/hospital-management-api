const express = require('express');
const Patient = require('../models/Patient');
const { protect, authorize } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/', protect, authorize('admin', 'receptionist', 'patient'), async (req, res, next) => {
  try {
    const patient = await Patient.create({ ...req.body, user: req.user._id });
    res.status(201).json(patient);
  } catch (error) {
    next(error);
  }
});

router.get('/', protect, async (req, res, next) => {
  try {
    const patients = await Patient.find().populate('user', 'name email role');
    res.json(patients);
  } catch (error) {
    next(error);
  }
});

router.get('/:id', protect, async (req, res, next) => {
  try {
    const patient = await Patient.findById(req.params.id).populate('user', 'name email role');
    if (!patient) return res.status(404).json({ message: 'Patient not found' });
    res.json(patient);
  } catch (error) {
    next(error);
  }
});

router.put('/:id', protect, authorize('admin', 'doctor', 'receptionist'), async (req, res, next) => {
  try {
    const patient = await Patient.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!patient) return res.status(404).json({ message: 'Patient not found' });
    res.json(patient);
  } catch (error) {
    next(error);
  }
});

router.delete('/:id', protect, authorize('admin'), async (req, res, next) => {
  try {
    const patient = await Patient.findByIdAndDelete(req.params.id);
    if (!patient) return res.status(404).json({ message: 'Patient not found' });
    res.json({ message: 'Patient deleted successfully' });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
