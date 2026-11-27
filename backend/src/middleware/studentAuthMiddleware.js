const jwt = require("jsonwebtoken");

const studentAuthMiddleware = (req, res, next) => {
    try {
        const token = req.cookies?.studentToken;

        if (!token) {
            return res.status(401).json({
                message: "Student login required"
            });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        if (decoded.role !== "student") {
            return res.status(403).json({
                message: "Student access only"
            });
        }

        req.user = decoded;
        next();

    } catch (error) {
        return res.status(401).json({
            message: "Invalid or expired student token"
        });
    }
};

module.exports = studentAuthMiddleware;
