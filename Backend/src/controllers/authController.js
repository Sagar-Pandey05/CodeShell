const User = require("../models/User");
const bcrypt = require("bcryptjs");
const redisClient = require("../config/redis");
const transporter = require("../config/mailer");

exports.registerUser = async (req, res) => {
  try {
    const { name, email, phone_number, password } = req.body;

    // Validate input
    if (!name || !email || !phone_number || !password) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    // Check existing user
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(409).json({
        success: false,
        message: "User already exists",
      });
    }

    // password stength
    if (password.length<8 && !/\d/.test(password) && !/[A-Z]/.test(password)) {
      return res.status(400).json({
        success: false,
        message: "Password must be at least 8 characters long, contain at least one number and one uppercase letter",
      });
    }

    // email check
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      return res.status(400).json({
        success: false,
        message: "Invalid email format",
      });
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create user
    const user = await User.create({
      name,
      email,
      phone_number,
      password: hashedPassword,
    });

    // 5. Response
    res.status(201).json({
      success: true,
      message: "User registered successfully",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

exports.loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required",
      });
    }

    const user = await User.findOne({email});
    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid credentials",
      });
    }
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid credentials",
      });
    }
    res.status(200).json({
      success: true,
      message: "Login successful",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

exports.forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;
    if (!email) {
      return res.status(400).json({
        success: false,
        message: "Email is required",
      })
    }

    const user = await User.findOne({email});
    if (!user) {
      return res.status(404).json({
      success: false,
      message: "User not found", }) 
    
    }

    //send otp to email
    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    // Store OTP in Redis (5 minutes)
    await redisClient.setEx(`otp:${email}`, 300, otp);

    // Send email
    await transporter.sendMail({
      from: `"CodeShell" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: "Your OTP Verification Code For Forgot Password",
      html: `<h2>Your OTP is: ${otp}</h2><p>Valid for 5 minutes. Forgot your password using this OTP.</p><p>Thanks and Regards,<br/>CodeShell Team</p>`,
    });
    
    res.status(200).json({
      success: true,
      message: "OTP sent to email",
    });
  } 
  catch (error) {
      console.error("Send OTP Error:", error);
      res.status(500).json({ message: "Failed to send OTP" });
  }   
}

exports.changePassword = async (req, res) => {
  try {
    const { email, newPassword, confirmPassword } = req.body;

    if (!email || !newPassword || !confirmPassword) {
      return res.status(400).json({ message: "All fields are required" });
    }
    if (newPassword !== confirmPassword) {
      return res.status(400).json({ message: "Passwords do not match" });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    // Hash new password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(newPassword, salt);

    // Update password
    user.password = hashedPassword;
    await user.save();

    res.status(200).json({ message: "Password changed successfully" });
  }
  catch (error) {
    res.status(500).json({ message: "Failed to change password" });
  }
}