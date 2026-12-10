import express from "express";
import passport from "passport";
import { isAuthenticated } from "../middlewares/isAuthenticated.js";
import {
    checkAuth,
    forgotPassword,
    login,
    logout,
    resetPassword,
    signup,
    updateProfile,
    verifiEmail,
    googleAuthSuccess,
    resendVerificationOTP
} from "../controller/user.controller.js";


const router = express.Router();

// Existing Authentication Routes
router.route("/check-auth").get(isAuthenticated, checkAuth)
router.route("/signup").post(signup)
router.route("/login").post(login)
router.route("/logout").post(logout)
router.route("/verify-email").post(verifiEmail);
router.route("/resend-otp").post(resendVerificationOTP);
router.route("/forgot-password").post(forgotPassword)
router.route("/reset-password/:token").post(resetPassword)
router.route("/profile/update").put(isAuthenticated, updateProfile)


// Google Login Start
router.get("/google", passport.authenticate("google", {
    scope: ["profile", "email"],
    session: false,
    prompt: "select_account"
}));

// Google Login Callback
router.get("/google/callback", passport.authenticate("google", 
    {
        session: false,
        failureRedirect: "http://localhost:5173/login?error=google_auth_failed"
    }),
    googleAuthSuccess
);


export default router;

// router.get("/google/callback", (req, res, next) => {
//     passport.authenticate("google", { session: false }, (err, user, info) => {

//         // Actual error
//         if (err) {
//             console.error("GOOGLE PASSPORT ERROR:", err);
//             return res.redirect(
//                 "http://localhost:5173/login?error=server_error"
//             );
//         }

//         // User not found / authentication failed
//         if (!user) {
//             console.error("GOOGLE AUTH FAILED:", info);
//             return res.redirect(
//                 "http://localhost:5173/login?error=user_not_found"
//             );
//         }

//         // Authentication successful
//         req.user = user;

//         return googleAuthSuccess(req, res);
//       }
//     )(req, res, next);
//   }
// );