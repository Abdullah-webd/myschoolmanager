// routes/teacherRoutes.js
import express from "express";
import {  addStudent, resendStudentDetails,getAllStudents } from "../../controllers/student/addStudents.js";
import {
  assignStudentsToTeacher,
  getStudentsByTeacher,
} from "../../controllers/student/addStudents.js";

const router = express.Router()

router.post("/assign-to-teacher", assignStudentsToTeacher);
router.get("/assigned/:teacherId", getStudentsByTeacher);
router.post("/add", addStudent);
router.get("/", getAllStudents);
router.post("/send-details/:id", resendStudentDetails);

export default router;
