import express from "express";
import { registerUser, loginUser, getUsers, verifyEmail, resendOTP, getMyProfile, updateMyProfile } from '../controllers/auth.controller.js';
import { protect, admin } from '../middleware/auth.middleware.js';

const router = express.Router();

router.post('/register', registerUser);
router.post('/login', loginUser);
router.get('/users', protect, admin, getUsers);

router.post('/verify-email', verifyEmail);
router.post('/resend-otp', resendOTP);

router.get('/profile', protect, getMyProfile)
router.put('/profile', protect, updateMyProfile)

export default router;