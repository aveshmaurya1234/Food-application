import { MailtrapClient } from "mailtrap";
import env from "../config/env.js";

export const client = new MailtrapClient({
    token: env.MAILTRAP_API_TOKEN,
    // sandbox ise use karane par OTP mailtrap par jata hai 
    // sandbox: true,
    // testInboxId: Number(env.MAILTRAP_INBOX_ID),
});

export const sender = {
    email: "hello@example.com",
    name: "FoodMitra Test",
};