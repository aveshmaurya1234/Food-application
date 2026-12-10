import passport from "passport";
import { Strategy as GoogleStrategy } from "passport-google-oauth20";
import env from "../config/env.js"
import { User } from "../models/user.models.js";

export default function googleAuthMiddleware(app) {

    app.use(passport.initialize());

    passport.use(new GoogleStrategy(
        {
            clientID: env.GOOGLE_CLIENT_ID,
            clientSecret: env.GOOGLE_CLIENT_SECRET,
            callbackURL: env.GOOGLE_CALLBACK_URL
        },

        async (accessToken, refreshToken, profile, done) => {
            try {
                const email = profile.emails?.[0]?.value?.toLowerCase();
                const emailVerified = profile._json?.email_verified === true;
                if (!email || !emailVerified) {
                    return done(null, false);
                }

                // First find user by Google ID
                let user = await User.findOne({ googleId: profile.id });

                if (user) {
                    user.lastLogin = new Date();
                    await user.save();

                    return done(null, user);
                }

                // Find existing account by email
                user = await User.findOne({ email });

                if (user) {
                    // Do not silently link a different Google account
                    if (user.googleId && user.googleId !== profile.id) {
                        return done(null, false);
                    }

                    // Link verified Google account
                    user.googleId = profile.id;
                    user.isVerified = true;
                    user.lastLogin = new Date();

                    if (!user.profilePicture) {
                        user.profilePicture = profile.photos?.[0]?.value || "";
                    }

                    await user.save();
                    return done(null, user);
                }

                // Create new Google user
                const newUser = await User.create({
                    fullname: profile.displayName || profile.name?.givenName || "Google User",
                    email,
                    googleId: profile.id,
                    profilePicture:profile.photos?.[0]?.value || "",
                    isVerified: true,
                    lastLogin: new Date()
                });

                return done(null, newUser);

            } catch (error) {
                console.error("Google Strategy Error:", error);
                return done(error, null);
            }
        }

    ));
}