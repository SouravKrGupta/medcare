const MedicineComposition = require('../models/MedicineComposition');

// Get all medicine compositions
const getMedicineCompositions = async (req, res) => {
  try {
    const compositions = await MedicineComposition.find().populate('medicineId');
    res.status(200).json(compositions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get medicine composition by ID
const getMedicineCompositionById = async (req, res) => {
  try {
    const composition = await MedicineComposition.findById(req.params.id).populate('medicineId');
    if (!composition) {
      return res.status(404).json({ message: 'Medicine composition not found' });
    }
    res.status(200).json(composition);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Create new medicine composition
const createMedicineComposition = async (req, res) => {
  try {
    const { medicineId, ingredient, strength } = req.body;
    const composition = new MedicineComposition({ medicineId, ingredient, strength });
    await composition.save();
    await composition.populate('medicineId');
    res.status(201).json(composition);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update medicine composition
const updateMedicineComposition = async (req, res) => {
  try {
    const { medicineId, ingredient, strength } = req.body;
    const composition = await MedicineComposition.findByIdAndUpdate(
      req.params.id,
      { medicineId, ingredient, strength },
      { new: true }
    ).populate('medicineId');
    if (!composition) {
      return res.status(404).json({ message: 'Medicine composition not found' });
    }
    res.status(200).json(composition);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete medicine composition
const deleteMedicineComposition = async (req, res) => {
  try {
    const composition = await MedicineComposition.findByIdAndDelete(req.params.id);
    if (!composition) {
      return res.status(404).json({ message: 'Medicine composition not found' });
    }
    res.status(200).json({ message: 'Medicine composition deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getMedicineCompositions,
  getMedicineCompositionById,
  createMedicineComposition,
  updateMedicineComposition,
  deleteMedicineComposition
};