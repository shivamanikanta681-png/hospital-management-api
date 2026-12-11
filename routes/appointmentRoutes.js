const express = require('express');
const Appointment = require('../models/Appointment');
const { protect, authorize } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/', protect, async (req, res, next) => {
  try {
    const appointment = await Appointment.create(req.body);
    res.status(201).json(appointment);
  } catch (error) {
    next(error);
  }
});

router.get('/', protect, async (req, res, next) => {
  try {
    const appointments = await Appointment.find()
      .populate('patient', 'name age gender phone')
      .populate('doctor', 'name email');
    res.json(appointments);
  } catch (error) {
    next(error);
  }
});

router.put('/:id', protect, authorize('admin', 'doctor', 'receptionist'), async (req, res, next) => {
  try {
    const appointment = await Appointment.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!appointment) return res.status(404).json({ message: 'Appointment not found' });
    res.json(appointment);
  } catch (error) {
    next(error);
  }
});

router.delete('/:id', protect, authorize('admin', 'receptionist'), async (req, res, next) => {
  try {
    const appointment = await Appointment.findByIdAndDelete(req.params.id);
    if (!appointment) return res.status(404).json({ message: 'Appointment not found' });
    res.json({ message: 'Appointment deleted successfully' });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
