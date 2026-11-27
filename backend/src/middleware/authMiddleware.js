const jwt = require("jsonwebtoken");

function authMiddleware(req, res, next) {
    try {
        const token = req.cookies?.token;

        if (!token) {
            return res.status(401).json({
                message: "Authentication required. Please login."
            });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // IMPORTANT: Check user role
        if (decoded.role !== "admin") {
            return res.status(403).json({
                message: "Admin access only"
            });
        }

        req.user = decoded;
        next();

    } catch (error) {
        return res.status(401).json({
            message: "Invalid or expired token. Please login again."
        });
    }
}

module.exports = authMiddleware;
