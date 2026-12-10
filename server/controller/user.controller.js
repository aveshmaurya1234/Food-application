import { User } from "../models/user.models.js";
import bcrypt from 'bcryptjs'
import crypto from 'crypto'
import cloudinary from "../utils/cloudinary.js";
import { generateVerificationCode } from "../utils/genetateVerification.js";
import { generateToken } from "../utils/generateToken.js";
import { sendEmailVerification, sendPasswordResetEmail, sendResetSuccessEmail, sendWelcomeEmail } from "../mailtrap/email.js";
import env from "../config/env.js";


export const googleAuthSuccess = async (req, res) => {
    try {
        // Passport se authenticated user milega
        const user = req.user;

        if (!user) {
            console.log("ERROR: User Missing");
            return res.redirect(`${env.CORS_ORIGIN}/login?error=no_user_google_auth_failed`);
        }

        // Generate JWT and Cookie
        const token = generateToken(res, user);

        // Redirect to Frontend
        return res.redirect(`${env.CORS_ORIGIN}/`);

    } catch (error) {
        console.error("GOOGLE CONTROLLER ERROR:", error);
        return res.redirect(`${env.CORS_ORIGIN}/login?error=server_error_google_auth_failed`);
    }
}

export const signup = async (req, res) => {
    try {
        const { fullname, email, password, contact } = req.body;

        if (!fullname || !email || !password || !contact) {
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            });
        }

        const normalizedEmail = email.trim().toLowerCase();

        // Check existing user
        let user = await User.findOne({ email: normalizedEmail });

        // Already verified
        if (user && user.isVerified) {
            return res.status(400).json({
                success: false,
                message: "User already exists. Please login."
            });
        }

        // Validate password
        if (password.length < 8) {
            return res.status(400).json({
                success: false,
                message: "Password must be at least 8 characters"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const verificationToken = String(generateVerificationCode());

        // OTP valid for 10 minutes
        const verificationTokenExpiresAt = new Date(Date.now() + 10 * 60 * 1000);

        // Create or update pending user
        if (user) {
            user.fullname = fullname;
            user.password = hashedPassword;
            user.contact = String(contact);
            user.verificationToken = verificationToken;
            user.verificationTokenExpiresAt =verificationTokenExpiresAt;

            await user.save();

        } else {
            user = await User.create({
                fullname,
                email: normalizedEmail,
                password: hashedPassword,
                contact: String(contact),
                verificationToken,
                verificationTokenExpiresAt,
                isVerified: false
            });
        }

        // Send OTP email
        // If Mailtrap fails, no JWT will be generated.
        try {
            await sendEmailVerification(normalizedEmail, verificationToken);
        } catch (emailError) {
            console.error("MAILTRAP ERROR:", emailError);

            return res.status(503).json({
                success: false,
                pendingVerification: true,
                email: normalizedEmail,
                message: "Account is pending verification, but email could not be sent. Please try again."
            });
        }

        // Do not generate JWT before OTP verification
        return res.status(201).json({
            success: true,
            pendingVerification: true,
            email: normalizedEmail,
            message: "OTP sent successfully. Please verify your email."
        });

    } catch (error) {
        console.error("SIGNUP ERROR:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to send verification OTP. Please try again."
        });
    }
};

export const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Email and password are required"
            });
        }

        const normalizedEmail = email.trim().toLowerCase();

        // Fetch password explicitly
        const user = await User.findOne({email: normalizedEmail}).select("+password");

        if (!user || !user.password) {
            return res.status(400).json({
                success: false,
                message: "Incorrect email or password"
            });
        }

        // Check password
        const isMatchPassword = await bcrypt.compare(password, user.password);

        if (!isMatchPassword) {
            return res.status(400).json({
                success: false,
                message: "Incorrect email or password"
            });
        }

        // Check email verification
        if (!user.isVerified) {
            return res.status(403).json({
                success: false,
                isVerified: false,
                pendingVerification: true,
                email: user.email,
                message: "Please verify your email before login"
            });
        }

        // Generate JWT
        generateToken(res, user);

        user.lastLogin = new Date();
        await user.save();

        // Never send password to frontend
        const userWithoutPassword = await User.findById(user._id).select("-password");

        return res.status(200).json({
            success: true,
            message: `Welcome back ${user.fullname}`,
            user: userWithoutPassword
        });

    } catch (error) {
        console.error("LOGIN ERROR:", error);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};

export const verifiEmail = async (req, res) => {
    try {
        const { email, otp } = req.body;

        if (!email || !otp) {
            return res.status(400).json({
                success: false,
                message: "Email and OTP are required"
            });
        }

        const user = await User.findOne({ email: email.trim().toLowerCase()})
        .select("+verificationToken +verificationTokenExpiresAt");

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        if (user.isVerified) {
            return res.status(400).json({
                success: false,
                message: "Email already verified"
            });
        }

        if (!user.verificationToken || String(user.verificationToken) !== String(otp)) {
            return res.status(400).json({
                success: false,
                message: "Invalid OTP"
            });
        }

        // Check OTP expiry
        if (
            !user.verificationTokenExpiresAt ||
            user.verificationTokenExpiresAt.getTime() < Date.now()
        ) {
            return res.status(400).json({
                success: false,
                message: "OTP expired. Please request a new OTP."
            });
        }

        // Verify account
        user.isVerified = true;
        user.verificationToken = undefined;
        user.verificationTokenExpiresAt = undefined;
        user.lastLogin = new Date();

        await user.save();
            
        // JWT only after successful verification
        generateToken(res, user);

        // send welcome to foodmitra email
        await sendWelcomeEmail(user.email, user.fullname)

        const userWithoutPassword = await User.findById(user._id).select("-password");

        return res.status(200).json({
            success: true,
            message: "Email verified successfully",
            user: userWithoutPassword
        });

    } catch (error) {
        console.error("VERIFY EMAIL ERROR:", error);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};

export const resendVerificationOTP = async (req, res) => {
    try {
        const { email } = req.body;
        if (!email) {
            return res.status(400).json({
                success: false,
                message: "Email is required"
            });
        }

        const user = await User.findOne({ email: email.trim().toLowerCase()});
        if (!user) {
            return res.status(404).json({
                success: false,
                message: "Please signup first"
            });
        }

        if (user.isVerified) {
            return res.status(400).json({
                success: false,
                message: "Email already verified. Please login."
            });
        }

        // Generate new OTP
        const verificationToken = String(generateVerificationCode());

        user.verificationToken = verificationToken;

        user.verificationTokenExpiresAt =new Date(Date.now() + 10 * 60 * 1000);

        await user.save();

        // Send OTP
        await sendEmailVerification(user.email, verificationToken);

        return res.status(200).json({
            success: true,
            message: "New OTP sent successfully"
        });

    } catch (error) {
        console.error("RESEND OTP ERROR:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to send OTP. Please try again later."
        });
    }
};

export const checkAuth = async (req, res) => {
    try {
        const user = await User.findById(req.id).select("-password");

        if (!user || !user.isVerified) {
            return res.status(401).json({
                success: false,
                message: "User not authenticated"
            });
        }

        return res.status(200).json({
            success: true,
            user
        });

    } catch (error) {
        console.error("CHECK AUTH ERROR:", error);
        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};

export const logout = async (_, res) => {
    try {
        res.clearCookie("token", {
            httpOnly: true,
            sameSite: "lax",
            path: "/"
        });

        return res.status(200).json({
            success: true,
            message: "Logged out successfully"
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};

export const forgotPassword = async(req, res) => {
    try{
        const {email} = req.body;
        if (!email) {
            return res.status(400).json({
                success: false,
                message: "Email not found."
            });
        }

        const normalizedEmail = email.trim().toLowerCase();

        const user = await User.findOne({email: normalizedEmail})
        if (!user) {
            return res.status(400).json({
                success: false,
                message: "User doesn't exist"
            });
        }
        
        const resetToken = crypto.randomBytes(40).toString('hax')
        const resetTokenExpiresAt = new Date(Date.now()+1*60*60*1000) //1hr
        user.resetPasswordToken = resetToken;
        user.resetPasswordTokenExpiresAt = resetTokenExpiresAt;
        await user.save()

        // send email
        await sendPasswordResetEmail(user.email, `${env.CORS_ORIGIN}/resetpassword/${resetToken}`)

        return res.status(200).json({
            success:true,
            message:"Password reset link sent to your email ",
        })
    }catch(error){
        console.log(error);
        return res.status(500).json({message:"Internal server error"})
    }
}

export const resetPassword = async(req, res) => {
    try{
        const {token} = req.params;
        const {newPassword} = req.body;
        
        if (!token) {
            return res.status(400).json({
                success: false,
                message: "Token not found."
            });
        }
        
        if (!newPassword) {
            return res.status(400).json({
                success: false,
                message: "Token not found."
            });
        }
        const user = await User.findOne({resetPasswordToken: token, 
            resetPasswordTokenExpiresAt: {$gt: Date.now()}
        })
        if(!user){
            return res.status(400).json({
                success:false,
                message: "Invalid or expired reset token "
            })
        }
        // update password
        const hashedPassword = await bcrypt.hash(newPassword, 10)
        user.password = hashedPassword;
        user.resetPasswordToken = undefined;
        user.resetPasswordTokenExpiresAt = undefined;
        await user.save()

        // send sucess reset email
        await sendResetSuccessEmail(user.email)

        return res.status(200).json({
            success:true,
            message:"Password reset successfully.",
        })
    }catch(error){
        console.log(error);
        return res.status(500).json({message:"Internal server error"})
    }
}

export const updateProfile = async(req, res) => {
    try{
        const userId = req.id;
        const {fullname, email, address, city, country, profilePicture} = req.body;

        // upload image on cloudinary
        let cloudResponse;
        cloudResponse = await cloudinary.uploader.upload(profilePicture)

        const updatedData = {fullname, email, address, city, country, profilePicture}

        const user = await User.findByIdAndUpdate(userId, updatedData, {new:true})

        return res.status(200).json({
            success:true,
            message:" Profile update successfully",
            user
        })

    }catch(error){
        console.log(error);
        return res.status(500).json({message:"Internal server error"})
    }
}