import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User, { ROLES } from '../models/User.js';
import { isEmail, isPasswordStrong, isUsernameValid } from '../utils/validate.js';

const router = express.Router();

// POST /api/auth/register
router.post('/register', async (req, res, next) => {
  try {
    const { username, email, password, role } = req.body;

    // Basic validation
    if (!isUsernameValid(username)) 
        return res.status(400).json({ 
          message: 'Invalid username (3-30 chars, letters/digits/_)' 
        });
    if (!isEmail(email)) 
       return res.status(400).json({ 
          message: 'Invalid email' 
      });
    if (!isPasswordStrong(password)) 
        return res.status(400).json({ 
          message: 'Password must be at least 6 characters' 
      });
    if (role && !ROLES.includes(role)) 
        return res.status(400).json({ 
          message: `Role must be one of: ${ROLES.join(', ')}`
     });

    // Unique checks
    const existing = await User.findOne({ 
      $or: [{ username }, { email }] 
    });
    if (existing) 
      return res.status(409).json({ 
        message: 'Username or email already exists' 
      });

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashed = await bcrypt.hash(password, salt);

    // Create user
    const user = await User.create({ username, email, password: hashed, role: role || 'student' });

    // Token
    const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, {
      expiresIn: process.env.JWT_EXPIRES_IN || '1d'
    });

    res.status(201).json({
      message: 'Registered successfully',
      user: { id: user._id, username: user.username, email: user.email, role: user.role },
      token
    });
  } catch (err) {
    next(err);
  }
});

// POST /api/auth/login
router.post('/login', async (req, res, next) => {
  console.log('Login attempt:', req.body);
  try {
    const { usernameOrEmail, password } = req.body;
    console.log('Login attempt:', { usernameOrEmail, password });
    if (!usernameOrEmail || !password) 
      return res.status(400).json({ 
        message: 'usernameOrEmail and password are required' 
      });

    // Find user by username or email
    const user = await User.findOne({
      $or: [
        { username: usernameOrEmail },
        { email: usernameOrEmail.toLowerCase() }
      ]
    });
    if (!user) return res.status(401).json({ 
      message: 'Invalid credentials' 
    });

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(401).json({ 
      message: 'Invalid credentials' 
    });

    const token = jwt.sign({ 
      id: user._id, role: user.role 
    }, 
      process.env.JWT_SECRET, 
      {
      expiresIn: process.env.JWT_EXPIRES_IN || '1d'
    });

    res.json({
      message: 'Logged in successfully',
      user: { 
        id: user._id, 
        username: user.username, 
        email: user.email, 
        role: user.role 
      },
      token
    });
  } catch (err) {
    next(err);
  }
});

export default router;
