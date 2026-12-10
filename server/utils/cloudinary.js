import {v2 as cloudinary} from "cloudinary"
import env from "../config/env.js"

cloudinary.config({
    api_key:env.API_KEY,
    cloud_name:env.CLOUD_NAME,
    api_secret:env.API_SECRET
})

export default cloudinary;