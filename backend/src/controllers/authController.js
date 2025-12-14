const authService = require('../services/authService');

exports.register = async (req, res, next) => {
  try {
    const result = await authService.registerUser(req.body);
    res.status(201).json({
      success: true,
      data: result,
    });
  } catch (error) { 
    next(error);
  }
};

exports.verifyOTP = async (req, res, next) => {
  try {
    const { email, otp } = req.body;
    const result = await authService.verifyOTP(email, otp);
    res.status(200).json({
      success: true,
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const result = await authService.loginUser(email, password);
    res.status(200).json({
      success: true,
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

exports.forgotPassword = async (req, res, next) => {
  try {
    const { email } = req.body;
    const result = await authService.forgotPassword(email);
    res.status(200).json({
      success: true,
      data: result,
    });
  } catch (error) {
    next(error);
  }
};
 
exports.resetPassword = async (req, res, next) => {
  try {
    const { email, otp, newPassword } = req.body;
    const result = await authService.resetPassword(email, otp, newPassword);
    res.status(200).json({
      success: true,
      data: result,
    });
  } catch (error) {
    next(error);
  }
};



























































// const authService = require('../services/authService');

// // Register
// exports.register = async (req, res, next) => {
//   try {
//     const result = await authService.registerUser(req.body);
//     res.status(201).json({
//       success: true,
//       data: result,
//     });
//   } catch (error) {
//     next(error);
//   }
// };

// // Verify OTP
// exports.verifyOTP = async (req, res, next) => {
//   try {
//     const { email, otp } = req.body;
//     const result = await authService.verifyOTP(email, otp);
//     res.status(200).json({
//       success: true,
//       data: result,
//     });
//   } catch (error) {
//     next(error);
//   }
// };

// // Login
// exports.login = async (req, res, next) => {
//   try {
//     const { email, password } = req.body;
//     const result = await authService.loginUser(email, password);
//     res.status(200).json({
//       success: true,
//       data: result,
//     });
//   } catch (error) {
//     next(error);
//   }
// };

// // Forgot password
// exports.forgotPassword = async (req, res, next) => {
//   try {
//     const { email } = req.body;
//     const result = await authService.forgotPassword(email);
//     res.status(200).json({
//       success: true,
//       data: result,
//     });
//   } catch (error) {
//     next(error);
//   }
// };

// // Reset password
// exports.resetPassword = async (req, res, next) => {
//   try {
//     const { email, otp, newPassword } = req.body;
//     const result = await authService.resetPassword(email, otp, newPassword);
//     res.status(200).json({
//       success: true,
//       data: result,
//     });
//   } catch (error) {
//     next(error);
//   }
// };