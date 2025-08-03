// models/Teacher.js
import mongoose from "mongoose";

const teacherSchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  subject: { type: String, required: true },
  password: { type: String, required: true },
  schoolId: { type: mongoose.Schema.Types.ObjectId, ref: "School" }, // Optional
}, { timestamps: true });

const Teacher =  mongoose.model('Teacher', teacherSchema);
export default Teacher;

