import mongoose from "mongoose";

const orderSchema = new mongoose.Schema(
    {
        // User who placed the order
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User", required: true,
        },

        // Restaurant from which order is placed
        restaurant: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Restaurant", required: true,
        },

        // Customer delivery details
        deliveryDetails: {
            name: { type: String, required: true, trim: true },
            email: { type: String, required: true, trim: true, lowercase: true },
            address: { type: String, required: true, trim: true },
            city: { type: String, required: true, trim: true },
            country: { type: String, required: true, trim: true },
            contact: { type: String, required: true, trim: true },
        },

        // Ordered food items
        cartItems:[
            {
                menuId: {
                    type: mongoose.Schema.Types.ObjectId,
                    ref: "Menu", required: true,
                },
                name:{ type: String, required: true, trim: true },
                image:{ type: String, required: true },
                price:{ type: Number, required: true, min: 0 },
                quantity:{ type: Number, required: true, min: 1 },
            }
        ],

        // Total order amount in INR
        totalAmount: { type: Number, required: true, min: 0 },

        // Food/order delivery status
        status:{
            type: String,
            enum: ["pending", "confirmed", "preparing", "outfordelivery", "delivered", "cancelled" ],
            default: "pending",
        },

        // Payment status
        paymentStatus: {
            type: String,
            enum: [ "pending", "paid", "failed", "refunded" ],
            default: "pending",
        },

        // Payment method
        paymentMethod: {
            type: String, 
            enum: ["COD", "Online"],
            default: "COD",
        },
        
        // Stripe payment/session ID
        stripeSessionId: {
            type: String,
            default: null,
        },
    },
    {
        timestamps: true,
    }
);

export const Order = mongoose.model("Order", orderSchema);