const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const { validate } = require('../middlewares/validateRequest');
const {
  registerValidation,
  loginValidation,
  verifyOtpValidation,
  forgotPasswordValidation,
  resetPasswordValidation,
} = require('../validations/authValidation');

// Register
router.post('/register', registerValidation, validate, authController.register);

// Verify OTP
router.post('/verify-otp', verifyOtpValidation, validate, authController.verifyOTP);

// Login
router.post('/login', loginValidation, validate, authController.login);

// Forgot password
router.post('/forgot-password', forgotPasswordValidation, validate, authController.forgotPassword);

// Reset password
router.post('/reset-password', resetPasswordValidation, validate, authController.resetPassword);

module.exports = router; 