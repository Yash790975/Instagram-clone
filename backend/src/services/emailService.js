const transporter = require('../config/email');

exports.sendOTPEmail = async (email, otp, purpose = 'verification') => {
  const subject = purpose === 'reset' 
    ? 'Password Reset OTP' 
    : 'Email Verification OTP';
  
  const message = purpose === 'reset'
    ? `Your password reset OTP is: ${otp}. This OTP will expire in 10 minutes.`
    : `Your verification OTP is: ${otp}. This OTP will expire in 10 minutes.`;

  const mailOptions = {
    from: process.env.EMAIL_FROM,
    to: email,
    subject: subject,
    html: `
      <div style="font-family: Arial, sans-serif; padding: 20px;">
        <h2>Instagram Mini Clone</h2>
        <p>${message}</p>
        <div style="background-color: #f0f0f0; padding: 15px; margin: 20px 0; text-align: center;">
          <h1 style="color: #333; margin: 0;">${otp}</h1>
        </div>
        <p>If you didn't request this, please ignore this email.</p>
      </div>
    `,
  };

  try {
    await transporter.sendMail(mailOptions);
    return { success: true };
  } catch (error) {
    console.error('Email sending error:', error);
    return { success: false, error: error.message };
  }
};