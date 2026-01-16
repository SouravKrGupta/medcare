const express = require('express');
const router = express.Router();
const { authenticate } = require('../middleware/auth');
const {
  globalSearch,
  searchMedicinesByCategory,
  searchMedicinesBySubcategory
} = require('../controllers/searchController');

// Global search across all entities
router.get('/', authenticate, globalSearch);

// Search medicines by category
router.get('/medicines-by-category', authenticate, searchMedicinesByCategory);

// Search medicines by subcategory
router.get('/medicines-by-subcategory', authenticate, searchMedicinesBySubcategory);

module.exports = router;