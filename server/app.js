import express from "express";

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


const app = express();

// Stripe webhook
app.post(
    "/api/v1/order/webhook",
    express.raw({ type: "application/json" }),
    stripeWebhook
);

// Security and common middlewares
securityMiddleware(app);

// Initialize Google Passport
googleAuthMiddleware(app)

// API Routes
app.use("/api/v1/user", userRouter);
app.use("/api/v1/restaurant", restaurantRouter);
app.use("/api/v1/menu", menuRouter);
app.use("/api/v1/order", orderRouter);

// 404 Not Found Middleware
app.use(RouteNotFound);

export default app;


// const DIRNAME = path.resolve()


// app.use(express.static(path.join(DIRNAME,"/client/dist")))
// app.use("*",(_, res) => {
//     res.sendFile(path.resolve(DIRNAME, "client", "dist", "index.html"))
// })

// app.use(express.static(path.join(DIRNAME, "client", "dist")));

// app.use(/.*/,(req, res) => {
//   res.sendFile(path.resolve(DIRNAME, "client", "dist", "index.html"));
// });