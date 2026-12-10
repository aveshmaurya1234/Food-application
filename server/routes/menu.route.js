import express from "express";
import { isAuthenticated } from "../middlewares/isAuthenticated.js";
import upload from "../middlewares/multer.js";
import { addMenu, deleteMenu, editMenu, toggleMenuAvailability } from "../controller/menu.controller.js";

const router = express.Router();

router.post("/", isAuthenticated, upload.single("image"), addMenu);
router.put("/edit/:id", isAuthenticated, upload.single("image"), editMenu);
router.delete("/delete/:id", isAuthenticated, deleteMenu);
router.patch("/:id/availability", isAuthenticated, toggleMenuAvailability);

export default router;