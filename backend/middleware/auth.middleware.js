import jwt from 'jsonwebtoken';
import User from '../models/user.model.js';


// Middleware to protect routes and ensure the user is authenticated
export const protect = async (req, res, next) => {
    let token;

    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer ')){
        try {
            token = req.headers.authorization.split(' ')[1];

            const decoded = jwt.verify(token, process.env.JWT_SECRET);

            const user = await User.findById(decoded.id).select('-password');

            if (!user) {
                return res.status(401).json({
                    message: 'Not authorized, user not found'
                });
            }

            req.user = user;

            next();

        } catch (error) {
            console.error('Error verifying token:', error);

            return res.status(401).json({ message: 'Not authorized, token failed' });
        }
    } else {
        res.status(401).json({ message: 'Not authorized, no token' });
    }
} 


// Middleware to check if the user is an admin
export const admin = (req, res, next) => {
    if (req.user && req.user.role === 'admin') {
        return next();
    } else {
        return res.status(403).json({
            message: 'Access denied, admin only'
        });
    }
};