import "dotenv/config";
import z from "zod" 
import appConstant from "../constant/app.constant.js";

const envSchema = z.object({
    RATELIMIT_WINDOWAS: z.coerce.number().default(appConstant.RATELIMIT_WINDOWAS),
    RATELIMIT: z.coerce.number().default(appConstant.RATELIMIT),

    PORT: z.coerce.number().default(appConstant.PORT),

    MONGO_URI: z.string().min(1),
    SECRET_KEY: z.string().min(1),

    CORS_ORIGIN: z.string().min(1),

    // Google OAuth
    GOOGLE_CLIENT_ID: z.string().min(1),
    GOOGLE_CLIENT_SECRET: z.string().min(1),
    GOOGLE_CALLBACK_URL: z.string().url(),

    // Cloudinary
    CLOUD_NAME: z.string().min(1),
    API_KEY: z.string().min(1),
    API_SECRET: z.string().min(1),

    // Mailtrap
    MAILTRAP_API_TOKEN: z.string().min(1),
    MAILTRAP_INBOX_ID: z.string().min(1),

    // Stripe
    STRIPE_PUBLISHABLE_KEY: z.string().min(1),
    STRIPE_SECRET_KEY: z.string().min(1),

    WEBHOOK_ENDPOINT_SECRET: z.string().min(1),
});

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
    console.error("Environment validation failed:", parsed.error.flatten().fieldErrors);
    process.exit(1);
}

export default parsed.data;