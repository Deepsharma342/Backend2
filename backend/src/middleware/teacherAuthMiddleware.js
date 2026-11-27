const jwt = require("jsonwebtoken");

const teacherAuthMiddleware = (req, res, next) => {
    try {
        const token = req.cookies?.teacherToken;

        if (!token) {
            return res.status(401).json({
                message: "Teacher login required"
            });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);
// console.log("Decoded teacher token:", decoded);
        if (decoded.role !== "teacher") {
            return res.status(403).json({
                message: "Teacher access only"
            });
        }

        req.user = decoded;
        next();

    } catch (error) {
        return res.status(401).json({
            message: "Invalid teacher token"
        });
    }
};

module.exports = teacherAuthMiddleware;