const redisClient = require("../config/redis");
const transporter = require("../config/mailer");

const generateOTP = () =>
  Math.floor(100000 + Math.random() * 900000).toString();

// 📌 SEND OTP
exports.sendOtp = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email)
      return res.status(400).json({ message: "Email is required" });

    const otp = generateOTP();

    // Store OTP in Redis (5 minutes)
    await redisClient.setEx(`otp:${email}`, 300, otp);

    // Send email
    await transporter.sendMail({
      from: `"CodeShell" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: "Your OTP Verification Code",
      html: `<h2>Your OTP is: ${otp}</h2><p>Valid for 5 minutes.</p><p>Thanks and Regards,<br/>CodeShell Team</p>`,
    });
    
    res.status(200).json({
      success: true,
      message: "OTP sent to email",
    });
  } catch (error) {
    console.error("Send OTP Error:", error);
    res.status(500).json({ message: "Failed to send OTP" });
  }
};

// 📌 VERIFY OTP
exports.verifyOtp = async (req, res) => {
  try {
    const { email, otp } = req.body;

    if (!email || !otp)
      return res.status(400).json({ message: "Email & OTP required" });

    const storedOtp = await redisClient.get(`otp:${email}`);

    if (!storedOtp)
      return res.status(400).json({ message: "OTP expired or invalid" });

    if (storedOtp !== otp)
      return res.status(400).json({ message: "Incorrect OTP" });

    // Delete OTP after verification
    await redisClient.del(`otp:${email}`);

    res.status(200).json({
      success: true,
      message: "OTP verified successfully",
    });
  } catch (error) {
    res.status(500).json({ message: "OTP verification failed" });
  }
};
