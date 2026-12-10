import express from "express";
import helmet from "helmet";
import hpp from "hpp";
import compression from "compression";
import cookieParser from "cookie-parser";
import cors from "cors";
import rateLimit from "express-rate-limit";
import env from "../config/env.js";

export default function securityMiddleware(app) {

    // 1. Security headers
    app.use(helmet());

    // 2. CORS configuration
    app.use(cors({
        origin: env.CORS_ORIGIN.split(",").map(
            (origin) => origin.trim()
        ),
        credentials: true
    }));

    // 3. Rate limiting // ek particular ip se 15 min 100 req allow hoo
    app.use(rateLimit({
        windowMs: env.RATELIMIT_WINDOWAS,
        limit: env.RATELIMIT,
        standardHeaders: true,
        legacyHeaders: false,
        message: {
            success: false,
            message: "Too many requests. Please try again later."
        }
    }));

    // 4. HTTP parameter pollution protection
    app.use(hpp());

    // 5. Response compression
    app.use(compression());

    // 6. Cookie parser
    app.use(cookieParser());

    // 7. Request body parsing
    app.use(express.json({limit: "10mb" }));
    app.use(express.urlencoded({extended: true, limit: "10mb"}));
}