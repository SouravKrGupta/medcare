const User = require('../models/User');
const Doctor = require('../models/Doctor');
const Otp = require('../models/Otp');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const transporter = require('../config/email');

// Generate OTP
const generateOtp = () => Math.floor(100000 + Math.random() * 900000).toString();

// Send OTP email
const sendOtpEmail = async (email, otp) => {
  console.log(`OTP for ${email}: ${otp}`); // For testing, log OTP instead of sending email
  // Uncomment below for actual email sending
  // const mailOptions = {
  //   from: process.env.EMAIL_USER,
  //   to: email,
  //   subject: 'Your OTP Code',
  //   text: `Your OTP code is ${otp}. It expires in 5 minutes.`
  // };
  // await transporter.sendMail(mailOptions);
};

// Register (send OTP for User/Doctor)
const register = async (req, res) => {
  console.log('API CALL: register', req.body);
  try {
    const { email, role } = req.body;

    // Validation
    if (!email || !role) {
      return res.status(400).json({ message: 'Email and role are required' });
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ message: 'Invalid email format' });
    }
    if (!['USER', 'DOCTOR'].includes(role)) {
      return res.status(400).json({ message: 'Invalid role' });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists' });
    }

    const otp = generateOtp();
    await Otp.create({ email, otp });
    await sendOtpEmail(email, otp);

    res.status(200).json({ message: 'OTP sent to email' });
  } catch (error) {
    console.log('ERROR in register:', error);
    res.status(500).json({ message: error.message });
  }
};

// Verify OTP
const verifyOtp = async (req, res) => {
  console.log('API CALL: verifyOtp', req.body);
  try {
    const { email, otp, role } = req.body;

    // Validation
    if (!email || !otp || !role) {
      return res.status(400).json({ message: 'Email, OTP, and role are required' });
    }
    if (!['USER', 'DOCTOR'].includes(role)) {
      return res.status(400).json({ message: 'Invalid role' });
    }

    const otpRecord = await Otp.findOne({ email, otp });
    if (!otpRecord) {
      return res.status(400).json({ message: 'Invalid OTP' });
    }

    // Create user with email verified
    const user = await User.create({ email, role, isEmailVerified: true });
    await Otp.deleteMany({ email }); // clean up

    console.log('OTP verified for:', email);
    res.status(201).json({ message: 'OTP verified', userId: user._id });
  } catch (error) {
    console.log('ERROR in verifyOtp:', error);
    res.status(500).json({ message: error.message });
  }
};

// Complete profile
const completeProfile = async (req, res) => {
  console.log('API CALL: completeProfile', req.body);
  try {
    const { userId, password, addresses, ...profileData } = req.body;

    // Validation
    if (!userId || !password) {
      return res.status(400).json({ message: 'UserId and password are required' });
    }
    if (password.length < 6) {
      return res.status(400).json({ message: 'Password must be at least 6 characters' });
    }
    if (!addresses || addresses.length === 0) {
      return res.status(400).json({ message: 'At least one address is required' });
    }
    // Validate addresses
    for (const addr of addresses) {
      if (!addr.fullName || !addr.phone || !addr.addressLine1 || !addr.city || !addr.state || !addr.pincode) {
        return res.status(400).json({ message: 'All address fields are required' });
      }
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const updateData = { password: hashedPassword, addresses };

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    if (!user.isEmailVerified) {
      return res.status(400).json({ message: 'Email not verified' });
    }

    await User.findByIdAndUpdate(userId, updateData);

    let doctorId = null;
    if (user.role === 'DOCTOR') {
      if (!profileData.specialization || !profileData.experience || !profileData.consultationFee) {
        return res.status(400).json({ message: 'Doctor fields are required' });
      }
      const doctor = await Doctor.create({
        userId,
        ...profileData
      });
      doctorId = doctor._id;
    }

    console.log('Profile completed for:', user.email);
    res.status(200).json({ message: 'Profile completed', doctorId });
  } catch (error) {
    console.log('ERROR in completeProfile:', error);
    res.status(500).json({ message: error.message });
  }
};

// Login
const login = async (req, res) => {
  console.log('API CALL: login', req.body);
  try {
    const { email, password } = req.body;

    // Validation
    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    const user = await User.findOne({ email });
    if (!user || !user.password) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    if (user.role === 'DOCTOR') {
      const doctor = await Doctor.findOne({ userId: user._id });
      if (!doctor || !doctor.approved) {
        return res.status(403).json({ message: 'Doctor not approved' });
      }
    }

    const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '1d' });
    console.log('Login successful for:', email);
    res.status(200).json({ token, user });
  } catch (error) {
    console.log('ERROR in login:', error);
    res.status(500).json({ message: error.message });
  }
};

// Register Admin (direct, no OTP)
const registerAdmin = async (req, res) => {
  console.log('API CALL: registerAdmin', req.body);
  try {
    const { email, password } = req.body;

    // Validation
    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ message: 'Invalid email format' });
    }
    if (password.length < 6) {
      return res.status(400).json({ message: 'Password must be at least 6 characters' });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      email,
      password: hashedPassword,
      role: 'ADMIN',
      isEmailVerified: true
    });

    console.log('Admin registered:', email);
    res.status(201).json({ message: 'Admin registered', userId: user._id });
  } catch (error) {
    console.log('ERROR in registerAdmin:', error);
    res.status(500).json({ message: error.message });
  }
};

// Approve Doctor (admin only)
const approveDoctor = async (req, res) => {
  console.log('API CALL: approveDoctor', req.body);
  try {
    const { doctorId } = req.body;

    // Validation
    if (!doctorId) {
      return res.status(400).json({ message: 'Doctor ID is required' });
    }

    const doctor = await Doctor.findByIdAndUpdate(doctorId, { approved: true });
    if (!doctor) {
      return res.status(404).json({ message: 'Doctor not found' });
    }

    console.log('Doctor approved:', doctorId);
    res.status(200).json({ message: 'Doctor approved' });
  } catch (error) {
    console.log('ERROR in approveDoctor:', error);
    res.status(500).json({ message: error.message });
  }
};

// Resend OTP
const resendOtp = async (req, res) => {
  console.log('API CALL: resendOtp', req.body);
  try {
    const { email, role } = req.body;

    // Validation
    if (!email || !role) {
      return res.status(400).json({ message: 'Email and role are required' });
    }
    if (!['USER', 'DOCTOR'].includes(role)) {
      return res.status(400).json({ message: 'Invalid role' });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser && existingUser.isEmailVerified) {
      return res.status(400).json({ message: 'User already verified' });
    }

    // Delete any existing OTP
    await Otp.deleteMany({ email });

    const otp = generateOtp();
    await Otp.create({ email, otp });
    await sendOtpEmail(email, otp);

    res.status(200).json({ message: 'OTP resent to email' });
  } catch (error) {
    console.log('ERROR in resendOtp:', error);
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  register,
  verifyOtp,
  completeProfile,
  login,
  registerAdmin,
  approveDoctor,
  resendOtp
};