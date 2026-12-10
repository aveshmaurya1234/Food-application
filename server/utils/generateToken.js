import jwt from "jsonwebtoken";
import env from "../config/env.js";

export const generateToken = (res, user) => {
    
    if (!user || !user._id) {
        throw new Error("User ID is missing");
    }

    const token = jwt.sign({userId:user._id}, env.SECRET_KEY, {expiresIn:'1d'});

    res.cookie("token", token, {
        httpOnly: true,
        sameSite: "lax",
        maxAge: 24 * 60 * 60 * 1000,
        path: "/"
    });

    return token;
};
