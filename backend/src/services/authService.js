const User = require('../models/User');
const { generateOTP, getOTPExpiry } = require('../utils/otpHelper');
const { generateToken } = require('../utils/tokenHelper');
const { sendOTPEmail } = require('./emailService');

exports.registerUser = async (userData) => {
  const { username, email, password } = userData;

  const existingUser = await User.findOne({ 
    $or: [{ email }, { username }] 
  });

  if (existingUser) {
    if (existingUser.email === email) {
      throw new Error('Email already registered');
    }
    throw new Error('Username already taken');
  }

  const otp = generateOTP();
  const otpExpiry = getOTPExpiry();

  const user = await User.create({
    username,
    email,
    password,
    otp,
    otpExpiry,
    isVerified: false,
  });

  await sendOTPEmail(email, otp, 'verification');

  return {
    message: 'Registration successful. Please check your email for OTP.',
    email: user.email,
  };
};

exports.verifyOTP = async (email, otp) => {
  const user = await User.findOne({ email });

  if (!user) {
    throw new Error('User not found');
  }

  if (user.isVerified) {
    throw new Error('User already verified');
  }

  if (!user.otp || !user.otpExpiry) {
    throw new Error('No OTP found. Please request a new one.');
  }

  if (new Date() > user.otpExpiry) {
    throw new Error('OTP has expired. Please request a new one.');
  }

  if (user.otp !== otp) {
    throw new Error('Invalid OTP');
  }

  user.isVerified = true;
  user.otp = undefined;
  user.otpExpiry = undefined;
  await user.save();

  const token = generateToken(user._id);

  return {
    message: 'Email verified successfully',
    token,
    user: {
      id: user._id,
      username: user.username,
      email: user.email,
    },
  };
};

exports.loginUser = async (email, password) => {
  const user = await User.findOne({ email });

  if (!user) {
    throw new Error('Invalid credentials');
  }

  if (!user.isVerified) {
    throw new Error('Please verify your email first');
  }

  const isPasswordCorrect = await user.comparePassword(password);

  if (!isPasswordCorrect) {
    throw new Error('Invalid credentials');
  }

  const token = generateToken(user._id);

  return {
    message: 'Login successful',
    token,
    user: {
      id: user._id,
      username: user.username,
      email: user.email,
    },
  };
};

exports.forgotPassword = async (email) => {
  const user = await User.findOne({ email });

  if (!user) {
    throw new Error('User not found');
  }

  const otp = generateOTP();
  const otpExpiry = getOTPExpiry();

  user.otp = otp;
  user.otpExpiry = otpExpiry;
  await user.save();

  await sendOTPEmail(email, otp, 'reset');

  return {
    message: 'Password reset OTP sent to your email',
  };
};

exports.resetPassword = async (email, otp, newPassword) => {
  const user = await User.findOne({ email });

  if (!user) {
    throw new Error('User not found');
  }

  if (!user.otp || !user.otpExpiry) {
    throw new Error('No OTP found. Please request a new one.');
  }

  if (new Date() > user.otpExpiry) {
    throw new Error('OTP has expired. Please request a new one.');
  }

  if (user.otp !== otp) {
    throw new Error('Invalid OTP');
  }

  user.password = newPassword;
  user.otp = undefined;
  user.otpExpiry = undefined;
  await user.save();

  return {
    message: 'Password reset successful. Please login with your new password.',
  };
};