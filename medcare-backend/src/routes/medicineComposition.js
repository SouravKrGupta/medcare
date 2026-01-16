const express = require('express');
const router = express.Router();
const { authenticate, authorize } = require('../middleware/auth');
const {
  getMedicineCompositions,
  getMedicineCompositionById,
  createMedicineComposition,
  updateMedicineComposition,
  deleteMedicineComposition
} = require('../controllers/medicineCompositionController');

// Public routes (GET only for USER and DOCTOR)
router.get('/', authenticate, getMedicineCompositions);
router.get('/:id', authenticate, getMedicineCompositionById);

// Admin only routes (POST, PUT, DELETE)
router.post('/', authenticate, authorize('ADMIN'), createMedicineComposition);
router.put('/:id', authenticate, authorize('ADMIN'), updateMedicineComposition);
router.delete('/:id', authenticate, authorize('ADMIN'), deleteMedicineComposition);

module.exports = router;