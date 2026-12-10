import mongoose from "mongoose";
import { CUISINES } from "../constant/foodOptions.js";

const restaurantSchema = new mongoose.Schema(
    {
        // Restaurant information
        restaurantName:{ type: String, required:true, trim: true },
        city:{ type: String, required:true, trim: true },
        country:{ type: String, required:true, trim: true },
        address:{ type: String, required:true, trim: true },

        // Delivery information (in minutes)
        deliveryTime:{ 
            type:Number, 
            required:true, 
            min: 1, max: 300,
            validate: {
                validator: Number.isInteger,
                message: "Delivery time must be a whole number.",
            },
        },

        // Restaurant cuisines
        cuisines: [{ type: String, enum: CUISINES }],

        // Restaurant image
        imageUrl:{ type:String, required:true, trim: true },

        // Restaurant owner
        user:{
            type: mongoose.Schema.Types.ObjectId, 
            ref: "User", required: true, unique: true,
        },

        // Restaurant menus
        menus:[{
            type: mongoose.Schema.Types.ObjectId, 
            ref: "Menu", 
        }],

        // Restaurant status
        isOpen: { type: Boolean, default: true },
    },{
        timestamps: true,
    }
)

restaurantSchema.path("cuisines").validate(
    (value) => Array.isArray(value) && value.length > 0,
    "Select at least one cuisine."
);

export const Restaurant = mongoose.model("Restaurant", restaurantSchema);