// server.js
import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import cookieParser from 'cookie-parser';
import authRoutes from './models/school/authRoutes.js'; // Import route
import paymentRoutes from './routes/payments/paymentsRoutes.js';
import teacherRoutes from './routes/teacher/teacherRoute.js';
import studentRoutes from './routes/student/studentRoute.js';
import otpRoutes from './routes/otp/otpRoutes.js';
import messageRoutes from './routes/messageRoutes.js';

// Import route

dotenv.config();

const app = express();

// Middlewares
app.use(cors({
  origin: 'http://localhost:3000', // frontend origin
  credentials: true
}));
app.use(express.json());
app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));


app.use('/api/auth', authRoutes);
app.use('/api/payments', paymentRoutes);
app.use('/api/otp', otpRoutes);
app.use('/api/teachers', teacherRoutes);
app.use('/api/students', studentRoutes);
app.use('/api/messages', messageRoutes);

app.get('/check-cookie', (req, res) => {
  const token = req.cookies.token;
  if (token) {
    res.json({ success: true, token });
  } else {
    res.json({ success: false, message: 'No token cookie' });
  }
});



// MongoDB Connection
mongoose.connect('mongodb+srv://webmastersmma:eANI0SwSST7zojY9@cluster0.1em9xrv.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0', {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => {
  console.log('✅ MongoDB connected');
  app.listen(process.env.PORT || 5000, () => {
    console.log(`🚀 Server running on port ${process.env.PORT || 5000}`);
  });
}).catch((err) => {
  console.error('❌ DB connection failed:', err.message);
});
