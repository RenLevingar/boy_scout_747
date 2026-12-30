
const jwt = require('jsonwebtoken');
const Admin = require('../models/Admin');

const authMiddleware = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({
                success: false,
                message: 'Authentication required'
            });
        }

        const token = authHeader.split(' ')[1];

        const decoded = jwt.verify(token, process.env.JWT_SECRET, {
            algorithms: ['HS256']
        });

        if (!decoded.adminId || decoded.role !== 'admin') {
            return res.status(403).json({
                success: false,
                message: 'Administrator access required'
            });
        }

        const admin = await Admin.findById(decoded.adminId).select('_id');

        if (!admin) {
            return res.status(401).json({
                success: false,
                message: 'Administrator account no longer exists'
            });
        }

        req.admin = decoded;
        next();

    } catch (error) {
        return res.status(401).json({
            success: false,
            message: 'Invalid or expired login. Please log in again.'
        });
    }
};

module.exports = authMiddleware;
