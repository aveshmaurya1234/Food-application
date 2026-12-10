import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
    {
        // Basic user information
        fullname: { type: String, required: true, trim: true },
        email: { type: String, required: true, unique: true, lowercase: true, trim: true,
            match: [/^\S+@\S+\.\S+$/, "Please enter a valid email"],
        },

        // select: false password aur sensitive tokens ko normal queries mein automatically return hone se rokta hai. Login ke waqt .select("+password") use karna hoga.
        password: { type: String, minlength: 8, select: false },
        contact: { type: String, default: "", trim: true },

        // Address information
        address: { type: String, default: "Update your address", trim: true },
        city: { type: String, default: "Update your city", trim: true },
        country: { type: String, default: "Update your country", trim: true },

        // Profile information
        profilePicture: { type: String, default: "" },

        // Google Authentication
        googleId: { type: String, unique: true, sparse: true },

        // Role management
        admin: { type: Boolean, default: false },

        // Authentication
        lastLogin:{ type: Date, default:Date.now },
        isVerified:{ type: Boolean, default:false  },

        // Password reset
        resetPasswordToken: { type: String, default: undefined, select: false },
        resetPasswordTokenExpiresAt: { type: Date, default: undefined, select: false },

        // Email verification
        verificationToken: { type: String, default: undefined, select: false },
        verificationTokenExpiresAt: { type: Date, default: undefined, select: false },
    },
    {
        timestamps: true,
    }
);

export const User = mongoose.model("User", userSchema);