import crypto from "crypto";

export const generateVerificationCode = (length = 6) => {
    const characters = "QWERTYUIOPASDFGHJKLZXCVBNMqwertyuiopasdfghjklzxcvbnm1234567890";

    let verificationCode = "";

    for (let i = 0; i < length; i++) {
        verificationCode += characters[crypto.randomInt(characters.length)];
    }

    return verificationCode;
};