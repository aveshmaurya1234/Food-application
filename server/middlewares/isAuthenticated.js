import jwt from "jsonwebtoken";
import env from "../config/env.js";

export const isAuthenticated = async (req, res, next) => {
    try {
        const token = req.cookies?.token;
        if (!token) {
            return res.status(401).json({
                success: false,
                message: "User not authenticated"
            });
        }

        // Verify JWT
        const decode = jwt.verify(token, env.SECRET_KEY);
        if (!decode?.userId) {
            return res.status(401).json({
                success: false,
                message: "Invalid token"
            });
        }

        // Set User ID
        req.id = decode.userId;

        next();
    } catch (error) {
        console.error("AUTH MIDDLEWARE ERROR:", error);
        return res.status(401).json({
            success: false,
            message: "Invalid or expired token"
        });
    }
};