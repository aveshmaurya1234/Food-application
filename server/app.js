import express from "express";
import path from "path";
import url from "url";

// Routes
import userRouter from "./routes/user.route.js";
import restaurantRouter from "./routes/restaurant.route.js";
import menuRouter from "./routes/menu.route.js";
import orderRouter from "./routes/order.routr.js";

// Middlewares
import securityMiddleware from "./middlewares/security.middleware.js";
import RouteNotFound from "./middlewares/notFound.middleware.js";
import googleAuthMiddleware from "./middlewares/googleOAuth.middleware.js";

import { stripeWebhook } from "./controller/order.controller.js";

const __dirname = path.dirname(url.fileURLToPath(import.meta.url));

const app = express();

// Stripe webhook
app.post(
    "/api/v1/order/webhook",
    express.raw({ type: "application/json" }),
    stripeWebhook
);

// Security and common middlewares
securityMiddleware(app);

// Initialize Google Passport // Google authentication
googleAuthMiddleware(app)

// 4. Serve React build files
const clientPath = path.join(__dirname, "../client/dist");
app.use(express.static(clientPath));

// API Routes
app.use("/api/v1/user", userRouter);
app.use("/api/v1/restaurant", restaurantRouter);
app.use("/api/v1/menu", menuRouter);
app.use("/api/v1/order", orderRouter);


// React frontend fallback
app.use((req, res, next) => {
  if ( req.method !== "GET" || req.path.startsWith("/api/")) {
    return next();
  }

  res.sendFile(path.join(clientPath, "index.html"));
});

// 404 Not Found Middleware
app.use(RouteNotFound);

export default app;