// routes/teacherRoutes.js
import express from "express";
import {  addTeacher, resendTeacherDetails,getAllTeachers } from "../../controllers/teacher/addTeachers.js";

const router = express.Router();

router.post("/add", addTeacher);
router.get("/", getAllTeachers);
router.post("/send-details/:id", resendTeacherDetails);

export default router;
