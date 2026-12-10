import mongoose from "mongoose";
import { Menu } from "../models/menu.models.js";
import { Order } from "../models/order.model.js";
import { Restaurant } from "../models/restaurant.model.js";
import uploadImageOncloudinary from "../utils/imageUploade.js";

export const createRestaurant = async(req, res) => {
    try{
        const {restaurantName, city, country, address, deliveryTime, cuisines} = req.body;
        const file = req.file;

        const existingRestaurant = await Restaurant.findOne({user:req.id});
        if(existingRestaurant){
            return res.status(400).json({
                success:false,
                message: "Restaurant already exists for this user"
            })
        }

        if(!file){
            return res.status(400).json({
                success:false,
                message: "Restaurant image is required"
            })
        }

        const parsedCuisines = JSON.parse(cuisines || "[]");

        const imageUrl = await uploadImageOncloudinary(file);

        const restaurant = await Restaurant.create({
            user: req.id, 
            restaurantName, 
            city, country, address, 
            deliveryTime: Number(deliveryTime),
            cuisines: parsedCuisines,
            imageUrl
        })

        return res.status(201).json({
            success:true,
            message:"Restaurant created successfully",
            restaurant
        })

    }catch(error){
        console.error("Create restaurant error:", error);
        return res.status(500).json({
            success: false,
            message: error.message || "Internal server error",
        });
    }
}

export const getRestaurant = async (req, res) => {
    try {
        const restaurant = await Restaurant.findOne({user: req.id}).populate("menus");
        if (!restaurant) {
            return res.status(200).json({
                success: false,
                restaurant: null,
                message: "Restaurant not found."
            });
        }

        return res.status(200).json({
            success: true,
            restaurant
        });

    } catch (error) {
        console.error("Get restaurant error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal server error."
        });
    }
};

export const updateRestaurant = async (req, res) => {
    try {
        const {restaurantName, city, country, address, deliveryTime, cuisines} = req.body;

        const restaurant = await Restaurant.findOne({ user: req.id });

        if (!restaurant) {
            return res.status(404).json({
                success: false,
                message: "Restaurant not found",
            });
        }

        if (restaurantName !== undefined) {
            restaurant.restaurantName = restaurantName.trim();
        }

        if (city !== undefined) {
            restaurant.city = city.trim();
        }

        if (country !== undefined) {
            restaurant.country = country.trim();
        }

        if (address !== undefined) {
            restaurant.address = address.trim();
        }

        if (deliveryTime !== undefined) {
            const parsedTime = Number(deliveryTime);

            if (!Number.isFinite(parsedTime) || parsedTime < 1) {
                return res.status(400).json({
                    success: false,
                    message: "Delivery time must be at least 1 minute.",
                });
            }

            restaurant.deliveryTime = parsedTime;
        }

        if (cuisines !== undefined) {
            let parsedCuisines;

            try {
                parsedCuisines = JSON.parse(cuisines);
            } catch {
                return res.status(400).json({
                    success: false,
                    message: "Invalid cuisines format.",
                });
            }

            if (!Array.isArray(parsedCuisines) || parsedCuisines.length === 0) {
                return res.status(400).json({
                    success: false,
                    message: "Select at least one cuisine.",
                });
            }

            restaurant.cuisines = parsedCuisines;
        }

        if (req.file) {
            restaurant.imageUrl = await uploadImageOncloudinary(req.file);
        }

        await restaurant.save();

        return res.status(200).json({
            success: true,
            message: "Restaurant updated successfully",
            restaurant,
        });

    } catch (error) {
        console.error("Update restaurant error:", error);

        return res.status(500).json({
            success: false,
            message: error.message || "Internal server error",
        });
    }
};

export const getRestaurantOrder = async (req, res) => {
    try {
        const restaurant = await Restaurant.findOne({ user: req.id });

        if (!restaurant) {
            return res.status(200).json({
                success: true,
                orders: [],
                message: "No restaurant found.",
            });
        }

        const orders = await Order.find({restaurant: restaurant._id})
            .populate("user", "fullname email contact")
            .populate("restaurant", "restaurantName city imageUrl")
            .sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            orders,
        });

    } catch (error) {
        console.error("Get restaurant orders error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to fetch restaurant orders.",
        });
    }
};

const ORDER_STATUSES = [
    "pending",
    "confirmed",
    "preparing",
    "outfordelivery",
    "delivered",
    "cancelled",
];

export const updateOrderStatus = async (req, res) => {
    try {
        const { orderId } = req.params;
        const { status } = req.body;

        if (!mongoose.Types.ObjectId.isValid(orderId)) {
            return res.status(400).json({
                success: false,
                message: "Invalid order ID",
            });
        }

        if (!ORDER_STATUSES.includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Invalid order status",
            });
        }

        const restaurant = await Restaurant.findOne({ user: req.id });

        if (!restaurant) {
            return res.status(404).json({
                success: false,
                message: "Restaurant not found",
            });
        }

        const order = await Order.findOne({
            _id: orderId,
            restaurant: restaurant._id,
        });

        if (!order) {
            return res.status(404).json({
                success: false,
                message: "Order not found for this restaurant",
            });
        }

        // -------------------------------------------
        // Don't allow changing cancelled/delivered
        // orders unnecessarily
        // -------------------------------------------

        if (order.status === "cancelled" || order.status === "delivered") {
            return res.status(400).json({
                success: false,
                message: `Order is already ${order.status}.`,
            });
        }

        order.status = status;

        // COD payment becomes paid when delivered
        if (order.paymentMethod === "COD" && status === "delivered") {
            order.paymentStatus = "paid";
        }

        await order.save();

        return res.status(200).json({
            success: true,
            message: "Order status updated successfully",
            order,
        });

    } catch (error) {
        console.error("Update order status error:",error);

        return res.status(500).json({
            success: false,
            message: "Internal server error.",
        });
    }
};

export const searchRestaurant = async (req, res) => {
    try {
        const searchText = req.params.searchText || "";
        const searchQuery = req.query.searchQuery || "";         // filter(cuisine => cuisine)
        const selectedCuisines = (req.query.selectedCuisines || "").split(",").filter(Boolean);
        const selectedCategories = (req.query.selectedCategories || "").split(",").filter(Boolean);

        // Escape special regex characters
        const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

        const queryConditions = [];

        // URL search: restaurant name, city, country
        if (searchText.trim()) {
            const regex = new RegExp(escapeRegex(searchText.trim()), "i");
            queryConditions.push({
                $or: [{ restaurantName: regex }, { city: regex }, { country: regex },],
            });
        }

        // Search input: restaurant name, city, country or cuisine
        if (searchQuery.trim()) {
            const regex = new RegExp(escapeRegex(searchQuery.trim()), "i");
            queryConditions.push({
                $or: [{ restaurantName: regex },{ city: regex },{ country: regex },{ cuisines: regex },],
            });
        }

        // Selected cuisines: any selected cuisine can match in array[]
        if (selectedCuisines.length > 0) {
            queryConditions.push({ cuisines: { $in: selectedCuisines },});
        }

        // Selected menu categories: find restaurants having matching menus
        if (selectedCategories.length > 0) {
            const restaurantIds = await Menu.distinct("restaurant", {
                category: { $in: selectedCategories },
                isAvailable: true,
            });

            queryConditions.push({
                _id: { $in: restaurantIds },
            });
        }

        const query = queryConditions.length > 0 ? { $and: queryConditions } : {};

        const restaurants = await Restaurant.find(query).sort({createdAt: -1,});

        return res.status(200).json({
            success: true,
            data: restaurants,
        });

    } catch (error) {
        console.error("Search restaurant error:", error);
        return res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }
};

export const getSingleRestaurant = async (req, res) => {
    try {
        const restaurantId = req.params.id;

        if (!mongoose.Types.ObjectId.isValid(restaurantId)) {
            return res.status(400).json({
                success: false,
                message: "Invalid restaurant ID",
            });
        }

        const restaurant = await Restaurant.findById(restaurantId).populate({
            path: "menus",
            options: { sort: { createdAt: -1 } },
        });

        if (!restaurant) {
            return res.status(404).json({
                success: false,
                message: "Restaurant not found",
            });
        }

        return res.status(200).json({
            success: true,
            restaurant,
        });

    } catch (error) {
        console.error("Get single restaurant error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }
};

export const updateRestaurantStatus = async (req, res) => {
    try {
        const { isOpen } = req.body;

        if (typeof isOpen !== "boolean") {
            return res.status(400).json({
                success: false,
                message: "Invalid restaurant status",
            });
        }

        const restaurant = await Restaurant.findOneAndUpdate(
            { _id: req.params.id, user: req.id },
            { isOpen },
            { new: true, runValidators: true }
        );

        if (!restaurant) {
            return res.status(404).json({
                success: false,
                message: "Restaurant not found",
            });
        }

        return res.status(200).json({
            success: true,
            message: `Restaurant is now ${isOpen ? "Open" : "Closed"}`,
            restaurant,
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};