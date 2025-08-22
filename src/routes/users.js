import express from 'express';
import { auth, requireRoles } from '../middleware/auth.js';

const router = express.Router();

// GET /api/users/me (any logged-in user)
router.get('/me', auth, async (req, res) => {
  res.json({ user: req.userDoc });
});

// GET /api/users/admin-stats (admin only)
router.get('/admin-stats', auth, requireRoles('admin'), async (req, res) => {
  // Demo payload for class purposes
  res.json({
    message: 'Admin-only stats',
    stats: {
      totalStudents: 1200,
      totalFaculty: 85,
      activeSessions: 42
    }
  });
});

// GET /api/users/role-only (Principal or faculty only)
router.get('/role-only', auth, requireRoles('Principal', 'faculty'), async (req, res) => {
  res.json({ message: `Hello ${req.user.role}, you have access to this endpoint.` });
});

export default router;