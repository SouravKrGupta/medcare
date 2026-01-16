const express = require('express');
const router = express.Router();
const { authenticate, authorize } = require('../middleware/auth');
const {
  getMedicines,
  getMedicineById,
  createMedicine,
  updateMedicine,
  deleteMedicine
} = require('../controllers/medicineController');

// Public routes (GET only for USER and DOCTOR)
router.get('/', authenticate, getMedicines);
router.get('/:id', authenticate, getMedicineById);

// Admin only routes (POST, PUT, DELETE)
router.post('/', authenticate, authorize('ADMIN'), createMedicine);
router.put('/:id', authenticate, authorize('ADMIN'), updateMedicine);
router.delete('/:id', authenticate, authorize('ADMIN'), deleteMedicine);

module.exports = router;