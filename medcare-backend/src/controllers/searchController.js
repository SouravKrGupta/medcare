const Category = require('../models/Category');
const Subcategory = require('../models/Subcategory');
const Medicine = require('../models/Medicine');
const MedicineComposition = require('../models/MedicineComposition');
const Prescription = require('../models/Prescription');

// Global search across all entities
const globalSearch = async (req, res) => {
  try {
    const { q, limit = 10 } = req.query;

    if (!q || q.trim().length < 2) {
      return res.status(400).json({ message: 'Search query must be at least 2 characters' });
    }

    const searchRegex = new RegExp(q.trim(), 'i');
    const searchLimit = parseInt(limit) || 10;

    // Search categories
    const categories = await Category.find({
      $or: [
        { name: searchRegex },
        { description: searchRegex }
      ]
    }).limit(searchLimit);

    // Search subcategories
    const subcategories = await Subcategory.find({
      $or: [
        { name: searchRegex },
        { description: searchRegex }
      ]
    }).populate('categoryId').limit(searchLimit);

    // Search medicines
    const medicines = await Medicine.find({
      $or: [
        { name: searchRegex },
        { manufacturer: searchRegex },
        { dosage: searchRegex },
        { uses: searchRegex },
        { sideEffects: searchRegex },
        { precautions: searchRegex }
      ]
    }).populate(['categoryId', 'subcategoryId']).limit(searchLimit);

    // Search medicine compositions
    const compositions = await MedicineComposition.find({
      $or: [
        { ingredient: searchRegex },
        { strength: searchRegex }
      ]
    }).populate('medicineId').limit(searchLimit);

    // Search prescriptions (only for doctors and the specific user)
    let prescriptions = [];
    if (req.user.role === 'DOCTOR') {
      prescriptions = await Prescription.find({
        doctorId: req.user._id,
        $or: [
          { notes: searchRegex }
        ]
      }).populate(['userId', 'doctorId', 'medicines.medicineId']).limit(searchLimit);
    } else if (req.user.role === 'USER') {
      prescriptions = await Prescription.find({
        userId: req.user._id,
        $or: [
          { notes: searchRegex }
        ]
      }).populate(['userId', 'doctorId', 'medicines.medicineId']).limit(searchLimit);
    }

    const results = {
      categories,
      subcategories,
      medicines,
      medicineCompositions: compositions,
      prescriptions
    };

    res.status(200).json({
      query: q,
      results,
      totalResults: categories.length + subcategories.length + medicines.length + compositions.length + prescriptions.length
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Search medicines by category
const searchMedicinesByCategory = async (req, res) => {
  try {
    const { categoryId, q } = req.query;
    const searchRegex = q ? new RegExp(q.trim(), 'i') : null;

    let query = { categoryId };
    if (searchRegex) {
      query.$or = [
        { name: searchRegex },
        { manufacturer: searchRegex },
        { dosage: searchRegex },
        { uses: searchRegex }
      ];
    }

    const medicines = await Medicine.find(query).populate(['categoryId', 'subcategoryId']);
    res.status(200).json(medicines);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Search medicines by subcategory
const searchMedicinesBySubcategory = async (req, res) => {
  try {
    const { subcategoryId, q } = req.query;
    const searchRegex = q ? new RegExp(q.trim(), 'i') : null;

    let query = { subcategoryId };
    if (searchRegex) {
      query.$or = [
        { name: searchRegex },
        { manufacturer: searchRegex },
        { dosage: searchRegex },
        { uses: searchRegex }
      ];
    }

    const medicines = await Medicine.find(query).populate(['categoryId', 'subcategoryId']);
    res.status(200).json(medicines);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  globalSearch,
  searchMedicinesByCategory,
  searchMedicinesBySubcategory
};