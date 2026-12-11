const mongoose = require('mongoose');

const patientSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    name: { type: String, required: true, trim: true },
    age: { type: Number, required: true, min: 0 },
    gender: { type: String, enum: ['Male', 'Female', 'Other'], required: true },
    phone: { type: String, required: true, trim: true },
    bloodGroup: { type: String, trim: true },
    medicalHistory: [{ type: String }],
  },
  { timestamps: true }
);

module.exports = mongoose.model('Patient', patientSchema);
