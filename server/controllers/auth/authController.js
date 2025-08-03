// controllers/authController.js
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../../models/user/user.js";
import Otp from "../../models/otp/otp.js";
import crypto from "crypto";
import nodemailer from "nodemailer";

const generateToken = (userId) => {
  return jwt.sign({ id: userId }, "Allahisone", {
    expiresIn: "7d",
  });
};

const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 587, // change from 465 to 587
  secure: false, // false for TLS (587)
  auth: {
    user: process.env.EMAIL_USER || "webmastersmma@gmail.com",
    pass: process.env.EMAIL_PASS || "dzzlinhxmmunnyfx",
  },
});
export const registerUser = async (req, res) => {
  const { schoolName, email, password, accountType } = req.body;

  try {
    if (!schoolName || !email || !password || !accountType) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: "User already exists" });
    }

    // 🔐 Generate OTP
    const otpCode = Math.floor(100000 + Math.random() * 900000).toString();
    const hashedOtp = crypto.createHash("sha256").update(otpCode).digest("hex");
    const otpExpires = new Date(Date.now() + 5 * 60 * 1000); // 5 minutes

    // 📧 Send OTP email first BEFORE saving user
    try {
      await transporter.sendMail({
        from: `"MySchoolManager" <no-reply@myschool.com>`,
        to: 'webmastersmma@gmail.com',
        subject: "Your OTP Code",
        html: `
          <h2>Hello ${schoolName},</h2>
          <p>Your OTP code is: <strong>${otpCode}</strong></p>
          <p>This code will expire in 5 minutes.</p>
          <br>
          <small>If you did not request this, please ignore this email.</small>
        `,
      });
    } catch (emailError) {
      console.error("OTP email failed:", emailError.message);
      return res.status(500).json({
        message: "Failed to send OTP. Please try again.",
      });
    }

    // 🧂 Hash password AFTER email sends successfully
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // ✅ Save user to DB
    const user = await User.create({
      schoolName,
      email,
      accountType,
      password: hashedPassword,
      otp: hashedOtp,
      expiresAt: otpExpires,
    });

    // 🍪 Set JWT token in cookie
    const token = generateToken(user._id);
    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    // 🥳 Send final response
    res.status(201).json({
      _id: user._id,
      schoolName: user.schoolName,
      email: user.email,
      accountType: user.accountType,
      message: "Registration successful. OTP sent to email.",
    });
  } catch (err) {
    console.error("Registration error:", err.message);
    res.status(500).json({ message: "Server error" });
  }
};

export const loginUser = async (req, res) => {
  const { email, password, accountType } = req.body;

  try {
    if (!email || !password || !accountType) {
      return res
        .status(400)
        .json({ message: "Email, password, and account type are required" });
    }
    const user = await User.findOne({ email, accountType });

    if (user && (await bcrypt.compare(password, user.password))) {
      // Generate JWT
      const token = generateToken(user._id);

      // Set cookie
      res.cookie("token", token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production", // set to true in production
        sameSite: "strict",
        maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
      });

      // Respond with user info (excluding token)
      res.status(200).json({
        _id: user._id,
        name: user.name,
        email: user.email,
        accountType: user.accountType,
        isAuthenticated:user.isAuthenticated,
        isOnboarded: user.isOnboarded,
        hasPaid: user.hasPaid,
        message: "Login successful",
      });
    } else {
      res.status(401).json({ message: "Invalid email or password" });
    }
  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

export const onbardUser = async (req, res) => {
  try {
    const {
      schoolName,
      location,
      phoneNumber,
      studentCapacity,
      accademicYear,
      subjects,
    } = req.body;

    // Validate required fields
    if (
      !schoolName ||
      !location ||
      !phoneNumber ||
      !studentCapacity ||
      !accademicYear ||
      !subjects ||
      !Array.isArray(subjects)
    ) {
      return res.status(400).json({ message: "All fields are required and 'subjects' must be an array." });
    }

    // Flatten subjects just in case it's nested
    const flatSubjects = subjects.flat();

    const userId = req.user.id;
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Update fields
    user.schoolName = schoolName;
    user.location = location;
    user.phoneNumber = phoneNumber;
    user.studentCapacity = studentCapacity;
    user.accademicYear = accademicYear;
    user.subjects = flatSubjects;
    user.isOnboarded = true; // Mark user as onboarded

    const updatedUser = await user.save();

    return res.status(200).json({
      user,
      _id: updatedUser._id,
      schoolName: updatedUser.schoolName,
      location: updatedUser.location,
      phoneNumber: updatedUser.phoneNumber,
      studentCapacity: updatedUser.studentCapacity,
      accademicYear: updatedUser.accademicYear,
      subjects: updatedUser.subjects,
      email: updatedUser.email,
      accountType: updatedUser.accountType,
    });

  } catch (err) {
    console.error("Onboarding error:", err.message);
    res.status(500).json({ message: "Server error. Try again later." });
  }
};

export const logout = (req, res) => {
  res.clearCookie("token");
  res.json({ message: "Logged out" });
};
