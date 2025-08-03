// models/student/student.js
import mongoose from "mongoose";

const studentSchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  classLevel: { type: String, required: true },
  password: { type: String, required: true },
  parentEmail: { type: String },
  schoolId: { type: mongoose.Schema.Types.ObjectId, ref: "School" },
  teacher: { type: mongoose.Schema.Types.ObjectId, ref: "Teacher" }, // 🆕 Assigned teacher
}, { timestamps: true });

const Student = mongoose.model("Student", studentSchema);
export default Student;
