// middleware/authMiddleware.js
import jwt from 'jsonwebtoken';
import User from '../models/user/user.js';

export const protect = (req, res, next) => {
  console.log('Cookies:', req.cookies); // 👀

  const token = req.cookies.token;
  if (!token) return res.status(401).json({ message: 'Not authorized' });

  try {
    const decoded = jwt.verify(token, 'Allahisone');
    req.user = decoded;
    console.log('Decoded user:', req.user); // 👀
    next();
  } catch (err) {
    return res.status(401).json({ message: 'Invalid token' });
  }
};


