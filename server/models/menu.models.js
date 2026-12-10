import mongoose from "mongoose";
import { MENU_CATEGORIES } from "../constant/foodOptions.js";

const menuSchema = new mongoose.Schema(
    {
        // Food information
        title:{ type: String, required: true, trim: true },
        description:{ type: String, required: true, trim: true },
        price:{ type: Number, required: true, min: 0 },
        image:{ type: String, required: true, trim: true },

        // Food category
        category: { type: String, required: true, trim: true, enum: MENU_CATEGORIES },

        // Food availability
        isAvailable: { type: Boolean, default: true },

        // Restaurant relationship
        restaurant: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Restaurant", required: true,
        },
    },
    {
        timestamps: true,
    }
);

export const Menu = mongoose.model("Menu", menuSchema);