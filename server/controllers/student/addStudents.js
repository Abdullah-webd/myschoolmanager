import Student from "../../models/student/student.js";
import Teacher from "../../models/teacher/teacher.js";
import bcrypt from "bcryptjs";
import sendEmail from "../../utils/sendEmail.js";
import crypto from "crypto";

// Add new student
export const addStudent = async (req, res) => {
  try {
    const { fullName, email, classLevel, schoolId,parentEmail } = req.body;

    // Check if student already exists
    const existingStudent = await Student.findOne({ email });
    if (existingStudent) {
      return res.status(400).json({ message: "Student already exists" });
    }

    // Generate random password
    const plainPassword = crypto.randomBytes(6).toString("hex"); // 12-char password
    const hashedPassword = await bcrypt.hash(plainPassword, 10);

    // Save student to DB
    const newStudent = await Student.create({
      fullName,
      email,
      classLevel,
      password: hashedPassword,
      parentEmail,
      schoolId
    });

    // Send email to student
    const emailContent = `
      <h2>Hello ${fullName},</h2>
      <p>You’ve been added as a student to our platform.</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Password:</strong> ${plainPassword}</p>
      <p>Please log in and change your password immediately.</p>
    `;

    await sendEmail(email, "Welcome to Our Platform!", emailContent);

    res.status(201).json({
      message: "Student added and email sent successfully",
      student: newStudent
    });
  } catch (err) {
    console.error("Add Student Error:", err);
    res.status(500).json({ message: "Something went wrong" });
  }
};

// Resend student credentials (without actual password)
export const resendStudentDetails = async (req, res) => {
  try {
    const { id } = req.params;
    const student = await Student.findById(id);
    if (!student) return res.status(404).json({ message: "Student not found" });

    const emailContent = `
      <h2>Hello ${student.fullName},</h2>
      <p>You were previously added as a student on our platform.</p>
      <p><strong>Email:</strong> ${student.email}</p>
      <p><strong>Password:</strong> [Hidden for security reasons]</p>
      <p>If you’ve forgotten your password, please use the “Forgot Password” option.</p>
    `;

    await sendEmail(student.email, "Student Access Reminder", emailContent);
    res.status(200).json({ message: "Student details resent successfully" });
  } catch (err) {
    console.error("Resend Error:", err);
    res.status(500).json({ message: "Failed to resend student details" });
  }
};

// Get all students
export const getAllStudents = async (req, res) => {
  try {
    const students = await Student.find().sort({ createdAt: -1 });

    if (!students || students.length === 0) {
      return res.status(404).json({ message: "No students found" });
    }

    const sanitizedStudents = students.map(student => ({
      _id: student._id,
      fullName: student.fullName,
      email: student.email,
      classLevel: student.classLevel,
        parentEmail: student.parentEmail,
      password: "Generated", // don't expose the real one
      dateAdded: student.createdAt.toISOString().split('T')[0],
    }));

    res.status(200).json({
      message: "Students fetched successfully",
      count: sanitizedStudents.length,
      students: sanitizedStudents
    });
  } catch (err) {
    console.error("Error fetching students:", err.message);
    res.status(500).json({ message: "Failed to retrieve students" });
  }
};

export const assignStudentsToTeacher = async (req, res) => {
  try {
    const { teacherId, studentIds } = req.body;

    // Make sure the teacher exists
    const teacher = await Teacher.findById(teacherId);
    if (!teacher) return res.status(404).json({ message: "Teacher not found" });

    // Update each student
    await Student.updateMany(
      { _id: { $in: studentIds } },
      { $set: { teacher: teacherId } }
    );

    // Fetch full names of assigned students
    const updatedStudents = await Student.find({ _id: { $in: studentIds } });

    const studentNames = updatedStudents.map((student) => student.fullName);

    res.status(200).json({
      message: `Students successfully assigned to ${teacher.fullName}`,
      assignedStudents: studentNames,
    });
  } catch (err) {
    console.error("Assign Error:", err.message);
    res.status(500).json({ message: "Failed to assign students" });
  }
};



export const getStudentsByTeacher = async (req, res) => {
  try {
    const { teacherId } = req.params;

    const students = await Student.find({ teacher: teacherId })
      .sort({ createdAt: -1 })
      .select("fullName email classLevel parentEmail createdAt"); // 👈 only return what you need

    if (!students.length) {
      return res.status(404).json({ message: "No students assigned to this teacher" });
    }

    const formattedStudents = students.map(student => ({
      id: student._id,
      fullName: student.fullName,
      email: student.email,
      classLevel: student.classLevel,
      parentEmail: student.parentEmail,
      assignedAt: student.createdAt.toISOString().split('T')[0],
    }));

    res.status(200).json({
      message: "Students fetched successfully",
      count: formattedStudents.length,
      students: formattedStudents
    });
  } catch (err) {
    console.error("Fetch Assigned Students Error:", err.message);
    res.status(500).json({ message: "Error fetching assigned students" });
  }
};
