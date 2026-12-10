import express from "express";
import { 
    createRestaurant, 
    getRestaurant, 
    getRestaurantOrder, 
    getSingleRestaurant, 
    searchRestaurant, 
    updateOrderStatus, 
    updateRestaurant, 
    updateRestaurantStatus 
} from "../controller/restaurant.controller.js";
import { isAuthenticated } from "../middlewares/isAuthenticated.js";
import upload from "../middlewares/multer.js";

const router = express.Router();

router.route("/search/:searchText").get(isAuthenticated, searchRestaurant);
router.route("/")
  .post(isAuthenticated, upload.single("image"), createRestaurant)
  .get(isAuthenticated, getRestaurant)
  .put(isAuthenticated, upload.single("image"), updateRestaurant);

router.route("/order").get(isAuthenticated, getRestaurantOrder);
router.route("/order/:orderId/status").patch(isAuthenticated, updateOrderStatus);
router.route("/:id/status").patch(isAuthenticated, updateRestaurantStatus);
router.route("/:id").get(isAuthenticated, getSingleRestaurant);

export default router;