// utils/sendEmail.js
import nodemailer from "nodemailer";

const sendEmail = async (to, subject, html) => {
  const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 587,
  secure: false,
  requireTLS: true,
  auth: {
    user: process.env.EMAIL_USER || "webmastersmma@gmail.com",
      pass: process.env.EMAIL_PASS || "dzzlinhxmmunnyfx", // Make sure this app password is valid
  },
});


  await transporter.sendMail({
    from: `"StudyMaster Team" <${process.env.EMAIL_USER}>`,
    to: Array.isArray(to) ? to.join(',') : to,
    subject,
    html,
  });
};


export default sendEmail;
