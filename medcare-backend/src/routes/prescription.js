const express = require('express');
const router = express.Router();
const { authenticate, authorize } = require('../middleware/auth');
const {
  getPrescriptions,
  getPrescriptionById,
  getUserPrescriptions,
  createPrescription,
  updatePrescription,
  deletePrescription
} = require('../controllers/prescriptionController');

// User routes (GET their own prescriptions written by doctors)
router.get('/my', authenticate, authorize('USER'), getUserPrescriptions);

// Doctor routes (GET prescriptions they wrote, CREATE new prescriptions, UPDATE their prescriptions)
router.get('/', authenticate, authorize('DOCTOR'), getPrescriptions);
router.post('/', authenticate, authorize('DOCTOR'), createPrescription);
router.put('/:id', authenticate, authorize('DOCTOR'), updatePrescription);

// GET by ID for USER and DOCTOR (with access control in controller)
router.get('/:id', authenticate, getPrescriptionById);

module.exports = router;