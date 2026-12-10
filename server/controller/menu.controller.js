import { MENU_CATEGORIES } from "../constant/foodOptions.js";
import { Menu } from "../models/menu.models.js";
import { Restaurant } from "../models/restaurant.model.js";
import uploadImageOncloudinary from "../utils/imageUploade.js";
import mongoose from "mongoose";


// CREATE MENU
export const addMenu = async(req, res) => {
    try{
        const {title, description, price, category} = req.body;
        const file = req.file;

        // Find logged-in user's restaurant
        const restaurant = await Restaurant.findOne({user:req.id});
        if(!restaurant){
            return res.status(404).json({
                success:false,
                message: "Restaurant not founded "
            })
        }

        if (typeof title !== "string" || !title?.trim() || typeof description !== "string" || !description?.trim()) {
            return res.status(400).json({
                success: false,
                message: "Title and description are required",
            });
        }

        if (price === undefined || price === "" || !Number.isFinite(Number(price)) || Number(price) < 0) {
            return res.status(400).json({
                success: false,
                message: "Please enter a valid price",
            });
        }

        if (typeof category !== "string" || !category || !MENU_CATEGORIES.includes(category.trim())) {
            return res.status(400).json({
                success: false,
                message: "Please select a valid menu category",
            });
        }

        if (!file) {
            return res.status(400).json({
                success: false,
                message: "Menu image is required",
            });
        }

        const imageUrl = await uploadImageOncloudinary(file);

        // Create menu
        const menu = await Menu.create({
            title,
            description,
            price: Number(price),
            category,
            image: imageUrl,
            isAvailable: true,
            restaurant: restaurant._id,
        });

        // Add menu ID to restaurant
        restaurant.menus.push(menu._id);
        await restaurant.save();

        return res.status(201).json({
            success: true,
            message: "Menu added successfully",
            menu
        });

    } catch (error) {
        console.log("Add Menu Error:", error);
        return res.status(500).json({
            success: false,
            message: error.message || "Internal server error"
        });
    }
}

export const editMenu = async(req, res) => {
    try{
        const {id} = req.params;
        const {title,description, price, category} = req.body;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid menu ID",
            });
        }

        const restaurant = await Restaurant.findOne({user: req.id});
        if (!restaurant) {
            return res.status(404).json({
                success: false,
                message: "Restaurant not found"
            });
        }
        
        // Only allow editing this restaurant's menu
        const menu = await Menu.findOne({
            _id: id,
            restaurant: restaurant._id
        });
        
        if (!menu) {
            return res.status(404).json({
                success: false,
                message: "Menu not found"
            });
        }

        if (title !== undefined) menu.title = title.trim();
        if (description !== undefined) menu.description = description.trim();

        if (price !== undefined) {
            if (price === "" || !Number.isFinite(Number(price)) || Number(price) < 0) {
                return res.status(400).json({
                    success: false,
                    message: "Please enter a valid price",
                });
            }
            menu.price = Number(price);
        }

        if (category !== undefined) {
            if (!MENU_CATEGORIES.includes(category)) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid menu category",
                });
            }
            menu.category = category;
        }

        if (req.file) {
            menu.image = await uploadImageOncloudinary(req.file);
        }

        await menu.save()

        return res.status(200).json({
            success:true,
            message:"Menu updated successfully",
            menu
        })

    } catch (error) {
        console.log("Edit Menu Error:", error);
        return res.status(500).json({
            success: false,
            message: error.message || "Internal server error"
        });
    }
}

export const deleteMenu = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid menu ID",
            });
        }

        // // Step 1: Verify ownership before deleting
        const restaurant = await Restaurant.findOne({ user: req.id });
        if (!restaurant) {
            return res.status(404).json({
                success: false,
                message: "Restaurant not found"
            });
        }
 
        // Step 2: Find and delete the menu 
        const deletedMenu = await Menu.findOneAndDelete({
            _id: id,
            restaurant: restaurant._id
        });
        if (!deletedMenu) {
            return res.status(404).json({
                success: false,
                message: 'Menu not found!',
            });
        }

        // Step 3: Remove the deletedMenu ID from the restaurant's menus array
        restaurant.menus.pull(deletedMenu._id); // removes the menu ID from the array
        await restaurant.save();
        
        return res.status(200).json({
            success: true,
            message: 'Menu deleted successfully',
            menuId: deletedMenu._id
        });
    } catch (error) {
        console.log("Delete Menu Error:", error);
        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};

// TOGGLE MENU AVAILABILITY
export const toggleMenuAvailability = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid menu ID",
            });
        }

        // Find the restaurant owned by the logged-in user
        const restaurant = await Restaurant.findOne({ user: req.id });
        if (!restaurant) {
            return res.status(404).json({
                success: false,
                message: "Restaurant not found",
            });
        }

        // Ensure this menu belongs to the logged-in user's restaurant
        const menu = await Menu.findOne({
            _id: id,
            restaurant: restaurant._id,
        });
        if (!menu) {
            return res.status(404).json({
                success: false,
                message: "Menu not found",
            });
        }

        // Toggle availability
        menu.isAvailable = !menu.isAvailable;
        await menu.save();

        return res.status(200).json({
            success: true,
            message: menu.isAvailable ? "Menu is now available" : "Menu is now unavailable",
            menu,
        });

    } catch (error) {
        console.error("Toggle menu availability error:", error);
        return res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }
};