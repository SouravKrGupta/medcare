const express = require('express');
const router = express.Router();
const { authenticate, authorize } = require('../middleware/auth');
const {
  getSubcategories,
  getSubcategoryById,
  createSubcategory,
  updateSubcategory,
  deleteSubcategory
} = require('../controllers/subcategoryController');

// Public routes (GET only for USER and DOCTOR)
router.get('/', authenticate, getSubcategories);
router.get('/:id', authenticate, getSubcategoryById);

// Admin only routes (POST, PUT, DELETE)
router.post('/', authenticate, authorize('ADMIN'), createSubcategory);
router.put('/:id', authenticate, authorize('ADMIN'), updateSubcategory);
router.delete('/:id', authenticate, authorize('ADMIN'), deleteSubcategory);

module.exports = router;