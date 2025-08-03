// controllers/teacherController.js
import Teacher from "../../models/teacher/teacher.js";
import bcrypt from "bcryptjs";
import sendEmail from "../../utils/sendEmail.js";
import crypto from "crypto";

export const addTeacher = async (req, res) => {
  try {
    const { fullName, email, subject, schoolId } = req.body;

    // Check if teacher already exists
    const existingTeacher = await Teacher.findOne({ email });
    if (existingTeacher) {
      return res.status(400).json({ message: "Teacher already exists" });
    }

    // Generate random password
    const plainPassword = crypto.randomBytes(6).toString("hex"); // 12-char password
    const hashedPassword = await bcrypt.hash(plainPassword, 10);

    // Save teacher to DB
    const newTeacher = await Teacher.create({
      fullName,
      email,
      subject,
      password: hashedPassword,
      schoolId
    });

    // Send email
    const emailContent = `
      <h2>Hello ${fullName},</h2>
      <p>You’ve been added as a teacher at our platform.</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Password:</strong> ${plainPassword}</p>
      <p>Please log in and change your password immediately.</p>
    `;

    await sendEmail(email, "Welcome to Our Platform!", emailContent);

    res.status(201).json({ message: "Teacher added and email sent successfully", teacher: newTeacher });
  } catch (err) {
    console.error("Add Teacher Error:", err);
    res.status(500).json({ message: "Something went wrong" });
  }
};


export const resendTeacherDetails = async (req, res) => {
  try {
    const { id } = req.params;
    const teacher = await Teacher.findById(id);
    if (!teacher) return res.status(404).json({ message: "Teacher not found" });

    const emailContent = `
      <h2>Hello ${teacher.fullName},</h2>
      <p>You were previously added as a teacher on our platform.</p>
      <p><strong>Email:</strong> ${teacher.email}</p>
      <p><strong>Password:</strong> [Hidden for security reasons]</p>
      <p>If you’ve forgotten your password, please use the “Forgot Password” option.</p>
    `;

    await sendEmail(teacher.email, "Teacher Access Reminder", emailContent);
    res.status(200).json({ message: "Teacher details resent successfully" });
  } catch (err) {
    console.error("Resend Error:", err);
    res.status(500).json({ message: "Failed to resend teacher details" });
  }
};

// controllers/teacherController.js

export const getAllTeachers = async (req, res) => {
  try {
    const teachers = await Teacher.find().sort({ createdAt: -1 });

    if (!teachers || teachers.length === 0) {
      return res.status(404).json({ message: "No teachers found" });
    }

    // Map and sanitize the teachers
    const sanitizedTeachers = teachers.map(teacher => ({
      _id: teacher._id,
      fullName: teacher.fullName,
      email: teacher.email,
      subject: teacher.subject,
      password: "Generated", // Don't expose the actual password
      dateAdded: teacher.createdAt.toISOString().split('T')[0], // format: YYYY-MM-DD
    }));

    res.status(200).json({
      message: "Teachers fetched successfully",
      count: sanitizedTeachers.length,
      teachers: sanitizedTeachers
    });

  } catch (err) {
    console.error("Error fetching teachers:", err.message);
    res.status(500).json({ message: "Failed to retrieve teachers" });
  }
};


