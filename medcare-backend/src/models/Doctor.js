const mongoose = require('mongoose');

const DoctorSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },

  specialization: String,
  experience: Number,
  consultationFee: Number,
  availability: String,

  approved: { type: Boolean, default: false }

}, { timestamps: true });

module.exports = mongoose.model("Doctor", DoctorSchema);
