const express = require('express');
const { register, verifyOtp, completeProfile, login, registerAdmin, approveDoctor, resendOtp } = require('../controllers/authController');
const { authenticate, authorize } = require('../middleware/auth');

const router = express.Router();

router.post('/register', register); // for USER/DOCTOR, sends OTP
router.post('/resend-otp', resendOtp); // resend OTP
router.post('/verify-otp', verifyOtp);
router.post('/complete-profile', completeProfile);
router.post('/login', login);
router.post('/register-admin', registerAdmin); // direct for ADMIN
router.post('/approve-doctor', authenticate, authorize('ADMIN'), approveDoctor);

module.exports = router;