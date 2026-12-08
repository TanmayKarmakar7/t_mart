import User from '../models/user.model.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import sendEmail from '../utils/sendEmail.js';
import crypto from 'crypto';

// Generate JWT token
const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '30d' })
}

// Register a new user
export const registerUser = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if(!name || !email || !password) {
            return res.status(400).json({ message: 'Please provide all required fields' });
        }

        const existingUser = await User.findOne({ email });

        if(existingUser) {
            if (existingUser.isVerified) {
                return res.status(400).json({ message: 'User already exists' });
            }

            // An unverified account can recover by registering again with its email.
            // Keep the original account and password, but send a fresh OTP.
            const otp = crypto.randomInt(100000, 1000000).toString();
            existingUser.otp = await bcrypt.hash(otp, 10);
            existingUser.otpExpires = new Date(Date.now() + 5 * 60 * 1000);
            await existingUser.save();

            await sendEmail(
                existingUser.email,
                'Verify your T-Mart account',
                `Hello ${existingUser.name}!\n\nYour T-Mart verification OTP is: ${otp}\n\nThis OTP will expire in 5 minutes. Please do not share it with anyone.`
            );

            return res.status(200).json({
                message: 'An account already exists but is not verified. A new verification code has been sent.',
                _id: existingUser._id,
                name: existingUser.name,
                email: existingUser.email,
                role: existingUser.role
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10) 

        const newUser = await User.create({ 
            name, 
            email, 
            password: hashedPassword
        });

        if(newUser){
            const otp = crypto.randomInt(100000, 1000000).toString();

            const hashedOTP = await bcrypt.hash(otp, 10);

            newUser.otp = hashedOTP;
            newUser.otpExpires = new Date(Date.now() + 5 * 60 * 1000);

            await newUser.save();

            const message = `
                Welcome to T-Mart, ${name}!

                Thank you for registering.

                Your account verification OTP is: ${otp}

                This OTP will expire in 5 minutes.

                Please do not share this OTP with anyone.
            `;

            await sendEmail(email, 'Verify your T-Mart account', message)
            
            res.status(201).json({ 
                message: 'User Registration successful. Please verify your email.', 
                _id: newUser._id,
                name: newUser.name,
                email: newUser.email,
                role: newUser.role
            });
        } 
        else {
            res.status(400).json({ message: 'Invalid user data' });
        }

    }
    catch (error) {
        console.error('Error registering user:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
}

// Login user
export const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password){
            return res.status(400).json({ message: 'Please provide all required fields' });
        }

        const existingUser = await User.findOne({ email });

        if (!existingUser) {
            return res.status(400).json({ message: 'User does not exist, Please register first' })
        }

        if (!existingUser.isVerified) {
            return res.status(403).json({
                message: 'Please verify your email first'
            });
        }

        const isPasswordValid = await bcrypt.compare(password, existingUser.password);

        if(!isPasswordValid){
            return res.status(400).json({ message: 'Incorrect password' });
        }

        res.status(200).json({
            message: 'User logged in successfully',
            _id: existingUser._id,
            name: existingUser.name,
            email: existingUser.email,
            role: existingUser.role,
            token: generateToken(existingUser._id),
        });

    }
    catch (error) {
        console.error('Error logging in user:', error);
        res.status(500).json({ message: 'Internal server error' });
    }    
}


// Get all users
export const getUsers = async (req, res) => {
    try {
        const users = await User.find().select('-password');

        res.status(200).json(users);
    }
    catch (error) {
        console.error('Error fetching users:', error);
        res.status(500).json({ message: 'Internal server error' });
    }

}


// Verify email
export const verifyEmail = async (req, res) => {
    try {
        const { email, otp } = req.body;

        if (!email || !otp) {
            return res.status(400).json({
                message: 'Email and OTP are required'
            });
        }

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(404).json({
                message: 'User not found'
            });
        }

        if (user.isVerified) {
            return res.status(400).json({
                message: 'Email already verified'
            });
        }

        if (!user.otp || !user.otpExpires) {
            return res.status(400).json({
                message: 'OTP not found. Please request a new OTP'
            });
        }

        if (user.otpExpires < new Date()) {
            return res.status(400).json({
                message: 'OTP expired. Please request a new OTP'
            });
        }

        const isOTPValid = await bcrypt.compare(
            otp,
            user.otp
        );

        if (!isOTPValid) {
            return res.status(400).json({
                message: 'Invalid OTP'
            });
        }

        user.isVerified = true;
        user.otp = null;
        user.otpExpires = null;

        await user.save();

        return res.status(200).json({
            message: 'Email verified successfully',
            _id: user._id,
            name: user.name,
            email: user.email,
            role: user.role
        });

    } catch (error) {
        console.error('Email verification error:', error);

        return res.status(500).json({
            message: 'Internal server error'
        });
    }
};


// Resend OTP
export const resendOTP = async (req, res) => {
    try {
        const { email } = req.body;

        if (!email) {
            return res.status(400).json({
                message: 'Email is required'
            });
        }

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(404).json({
                message: 'User not found'
            });
        }

        if (user.isVerified) {
            return res.status(400).json({
                message: 'Email is already verified'
            });
        }

        // Generate new OTP
        const otp = crypto.randomInt(100000, 1000000).toString();

        // Hash OTP
        const hashedOTP = await bcrypt.hash(otp, 10);

        // Update OTP and expiration
        user.otp = hashedOTP;
        user.otpExpires = new Date(Date.now() + 5 * 60 * 1000);

        await user.save();

        // Send new OTP
        const message = `
            Hello ${user.name}!

            Your new T-Mart verification OTP is: ${otp}

            This OTP will expire in 5 minutes.

            Please do not share this OTP with anyone.
        `;

        await sendEmail(
            email,
            'Your new T-Mart verification OTP',
            message
        );

        return res.status(200).json({
            message: 'New OTP sent successfully'
        });

    } catch (error) {
        console.error('Error resending OTP:', error);

        return res.status(500).json({
            message: 'Internal server error'
        });
    }
};



// Get logged-in user's profile
export const getMyProfile = async (req, res) => {
    try {
        const user = await User.findById(req.user._id)
            .select('-password -otp -otpExpires')

        if (!user) {
            return res.status(404).json({
                message: 'User not found'
            })
        }

        res.status(200).json({
            message: 'Profile fetched successfully',
            user
        })

    } catch (error) {
        console.error('Get profile error:', error)

        res.status(500).json({
            message: 'Internal server error'
        })
    }
}


// Update logged-in user's profile
export const updateMyProfile = async (req, res) => {
    try {
        const { name, phoneNumber, address } = req.body

        const user = await User.findById(req.user._id)

        if (!user) {
            return res.status(404).json({
                message: 'User not found'
            })
        }

        // Update name
        if (name !== undefined) {
            if (typeof name !== 'string' || !name.trim()) {
                return res.status(400).json({
                    message: 'Name cannot be empty'
                })
            }

            user.name = name.trim()
        }

        // Update phone number
        if (phoneNumber !== undefined) {
            if (typeof phoneNumber !== 'string') {
                return res.status(400).json({
                    message: 'Invalid phone number'
                })
            }

            user.phoneNumber = phoneNumber.trim()
        }

        // Update address
        if (address !== undefined) {
            if (!address || typeof address !== 'object' || Array.isArray(address)) {
                return res.status(400).json({
                    message: 'Invalid address'
                })
            }

            const allowedFields = [
                'fullname',
                'landmark',
                'village',
                'post',
                'district',
                'state',
                'pinCode',
                'phoneNumber'
            ]

            for (const field of allowedFields) {
                if (address[field] !== undefined) {
                    if (typeof address[field] !== 'string') {
                        return res.status(400).json({
                            message: `Invalid address field: ${field}`
                        })
                    }

                    user.address[field] = address[field].trim()
                }
            }

        }

        await user.save()

        const updatedUser = await User.findById(user._id)
            .select('-password -otp -otpExpires')

        res.status(200).json({
            message: 'Profile updated successfully',
            user: updatedUser
        })

    } catch (error) {
        console.error('Update profile error:', error)

        res.status(500).json({
            message: 'Internal server error'
        })
    }
}
