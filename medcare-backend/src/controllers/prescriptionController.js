const Prescription = require('../models/Prescription');

// Get all prescriptions (doctor gets prescriptions they wrote)
const getPrescriptions = async (req, res) => {
  try {
    const prescriptions = await Prescription.find({ doctorId: req.user._id })
      .populate('userId')
      .populate('doctorId')
      .populate('medicines.medicineId');
    res.status(200).json(prescriptions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get prescription by ID
const getPrescriptionById = async (req, res) => {
  try {
    const prescription = await Prescription.findById(req.params.id)
      .populate('userId')
      .populate('doctorId')
      .populate('medicines.medicineId');
    if (!prescription) {
      return res.status(404).json({ message: 'Prescription not found' });
    }

    // USER can only access prescriptions written for them
    if (req.user.role === 'USER' && prescription.userId._id.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Access denied' });
    }

    // DOCTOR can only access prescriptions they wrote
    if (req.user.role === 'DOCTOR' && prescription.doctorId._id.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Access denied' });
    }

    res.status(200).json(prescription);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get prescriptions for current user (written by doctors)
const getUserPrescriptions = async (req, res) => {
  try {
    const prescriptions = await Prescription.find({ userId: req.user._id })
      .populate('userId')
      .populate('doctorId')
      .populate('medicines.medicineId');
    res.status(200).json(prescriptions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Create new prescription (doctor writes for user)
const createPrescription = async (req, res) => {
  try {
    const { userId, medicines, notes } = req.body;
    const prescription = new Prescription({
      userId,
      doctorId: req.user._id,
      medicines,
      notes
    });
    await prescription.save();
    await prescription.populate(['userId', 'doctorId', 'medicines.medicineId']);
    res.status(201).json(prescription);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update prescription (doctor updates their own prescriptions)
const updatePrescription = async (req, res) => {
  try {
    const { status, medicines, notes } = req.body;

    // First check if prescription exists and belongs to the doctor
    const existingPrescription = await Prescription.findById(req.params.id);
    if (!existingPrescription) {
      return res.status(404).json({ message: 'Prescription not found' });
    }

    if (existingPrescription.doctorId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Access denied' });
    }

    const prescription = await Prescription.findByIdAndUpdate(
      req.params.id,
      { status, medicines, notes },
      { new: true }
    ).populate(['userId', 'doctorId', 'medicines.medicineId']);

    res.status(200).json(prescription);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete prescription
const deletePrescription = async (req, res) => {
  try {
    const prescription = await Prescription.findByIdAndDelete(req.params.id);
    if (!prescription) {
      return res.status(404).json({ message: 'Prescription not found' });
    }
    res.status(200).json({ message: 'Prescription deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getPrescriptions,
  getPrescriptionById,
  getUserPrescriptions,
  createPrescription,
  updatePrescription,
  deletePrescription
};