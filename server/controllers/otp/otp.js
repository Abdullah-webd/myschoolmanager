import crypto from "crypto";
import User from "../../models/user/user.js"; // adjust path as needed

export const verifyOtp = async (req, res) => {
  const { userId, otp } = req.body;

  if (!userId || !otp) {
    return res.status(400).json({ message: "User ID and OTP are required" });
  }

  try {
    const user = await User.findById(userId);

    if (!user || !user.otp || !user.expiresAt) {
      return res.status(400).json({ message: "OTP not found or already verified" });
    }

    // Hash the entered OTP to compare
    const hashedOtp = crypto.createHash("sha256").update(otp).digest("hex");

    // Check if OTP matches
    if (hashedOtp !== user.otp) {
      return res.status(400).json({ message: "Invalid OTP" });
    }

    // Check if OTP has expired
    if (user.expiresAt < new Date()) {
      return res.status(400).json({ message: "OTP expired" });
    }

    // ✅ OTP is valid - clear it from the user model
    user.otp = undefined;
    user.expiresAt = undefined;
    user.isAuthenticated = true; // Mark user as authenticate
    await user.save();

    res.status(200).json({ message: "OTP verified successfully" });

  } catch (err) {
    console.error("OTP verification error:", err.message);
    res.status(500).json({ message: "OTP verification failed", error: err.message });
  }
};
