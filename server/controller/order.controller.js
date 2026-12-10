import Stripe from "stripe";
import { Order } from "../models/order.model.js";
import { Menu } from "../models/menu.models.js";
import { Restaurant } from "../models/restaurant.model.js";
import env from "../config/env.js";

const stripe = new Stripe(env.STRIPE_SECRET_KEY);

// ======================================================
// CREATE CHECKOUT SESSION
// ======================================================

export const createCheckoutSession = async (req, res) => {
    try {
        const {restaurantId, cartItems, deliveryDetails } = req.body;

        // -----------------------------------------------
        // Basic validation
        // -----------------------------------------------

        if (!restaurantId) {
            return res.status(400).json({
                success: false,
                message: "Restaurant ID is required.",
            });
        }

        if (!Array.isArray(cartItems) || cartItems.length === 0) {
            return res.status(400).json({
                success: false,
                message: "Cart is empty.",
            });
        }

        // -----------------------------------------------
        // Check restaurant
        // -----------------------------------------------

        const restaurant = await Restaurant.findById(restaurantId).populate("menus");
        if (!restaurant) {
            return res.status(404).json({
                success: false,
                message: "Restaurant not found.",
            });
        }

        if (!restaurant.isOpen) {
            return res.status(400).json({
                success: false,
                message: "Restaurant is currently closed.",
            });
        }

        // -----------------------------------------------
        // Get menu items
        // -----------------------------------------------

        const menuIds = cartItems.map((item) => item.menuId);

        const menuItems = await Menu.find({
            _id: { $in: menuIds },
            restaurant: restaurantId,
        });

        if (menuItems.length !== cartItems.length) {
            return res.status(400).json({
                success: false,
                message: "Some menu items are invalid.",
            });
        }

        // -----------------------------------------------
        // Check availability + calculate total
        // -----------------------------------------------

        let totalAmount = 0;

        const validatedCartItems = cartItems.map((cartItem) => {
            const menuItem = menuItems.find((item) =>
                item._id.toString() ===cartItem.menuId.toString()
            );

            if (!menuItem) {
                throw new Error(`Menu item not found: ${cartItem.menuId}`);
            }

            if (!menuItem.isAvailable) {
                throw new Error(`${menuItem.title} is currently unavailable.`);
            }

            const quantity = Number(cartItem.quantity);

            if (!Number.isInteger(quantity) || quantity < 1) {
                throw new Error(`Invalid quantity for ${menuItem.title}.`);
            }

            totalAmount += menuItem.price * quantity;

            return {
                menuId: menuItem._id,
                name: menuItem.title,
                image: menuItem.image,
                price: menuItem.price,
                quantity,
            };
        });

        // -----------------------------------------------
        // Create pending order
        // -----------------------------------------------

        const order = new Order({
            user: req.id,
            restaurant: restaurant._id,
            deliveryDetails,
            cartItems: validatedCartItems,
            totalAmount,
            status: "pending",
            paymentStatus: "pending",
            paymentMethod: "Online",
        });

        await order.save();

        // -----------------------------------------------
        // Stripe line items
        // -----------------------------------------------

        const lineItems = createLineItems(validatedCartItems);

        // -----------------------------------------------
        // Create Stripe session
        // -----------------------------------------------

        const session = await stripe.checkout.sessions.create({
            payment_method_types: ["card"],

            line_items: lineItems,
            mode: "payment",

            success_url:`${env.CORS_ORIGIN}/order/status`,
            cancel_url:`${env.CORS_ORIGIN}/cart`,

            metadata: {
                orderId: order._id.toString(),
            },
        });

        // Save Stripe session ID
        order.stripeSessionId = session.id;

        await order.save();

        return res.status(200).json({
            success: true,
            session: {
                id: session.id,
                url: session.url,
            },
        });

    } catch (error) {
        console.error("Create checkout session error:",error);

        return res.status(500).json({
            success: false,
            message: error.message || "Unable to create checkout session.",
        });
    }
};

// ======================================================
// CREATE STRIPE LINE ITEMS
// ======================================================

const createLineItems = (cartItems) => {
    return cartItems.map((item) => ({
        price_data: {
            currency: "inr",

            product_data: {
                name: item.name, ...(item.image ? {images: [item.image],} : {}),
            },

            unit_amount: Math.round(item.price * 100),
        },

        quantity: item.quantity,
    }));
};

// ======================================================
// STRIPE WEBHOOK
// ======================================================

export const stripeWebhook = async (req, res) => {
    const signature = req.headers["stripe-signature"];

    let event;

    try {
        event = stripe.webhooks.constructEvent( req.body, signature, env.WEBHOOK_ENDPOINT_SECRET);

    } catch (error) {
        console.error("Stripe webhook verification failed:",error.message);

        return res.status(400).send(`Webhook Error: ${error.message}`);
    }

    try {
        switch (event.type) {

            // -------------------------------------------
            // PAYMENT SUCCESS
            // -------------------------------------------

            case "checkout.session.completed": {
                const session = event.data.object;

                const orderId = session.metadata?.orderId;

                if (!orderId) {
                    console.error("Order ID missing in Stripe metadata.");
                    break;
                }

                const order = await Order.findById(orderId);

                if (!order) {
                    console.error("Order not found:",orderId);
                    break;
                }

                // Payment successful
                order.paymentStatus = "paid";

                // Food order can now be confirmed
                order.status = "confirmed";

                // Stripe amount is in paise
                if (session.amount_total != null) {
                    order.totalAmount = session.amount_total / 100;
                }

                await order.save();

                break;
            }

            // -------------------------------------------
            // PAYMENT FAILED
            // -------------------------------------------

            case "checkout.session.async_payment_failed": {
                const session = event.data.object;

                const orderId = session.metadata?.orderId;

                if (orderId) {
                    await Order.findByIdAndUpdate(orderId, { paymentStatus: "failed",});
                }

                break;
            }

            default:
                console.log(`Unhandled Stripe event: ${event.type}`);
        }

        return res.status(200).json({
            received: true,
        });

    } catch (error) {
        console.error("Stripe webhook handling error:",error);

        return res.status(500).json({
            success: false,
            message: "Webhook processing failed.",
        });
    }
};

// ======================================================
// GET USER ORDERS
// ======================================================

export const getOrders = async (req, res) => {
    try {
        const orders = await Order.find({user: req.id,})
            .populate("restaurant", "restaurantName imageUrl city")
            .sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            orders,
        });

    } catch (error) {
        console.error("Get orders error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to fetch orders.",
        });
    }
};