import express from 'express'
import { isAuthenticated } from '../middlewares/isAuthenticated.js'
import { createCheckoutSession, getOrders } from '../controller/order.controller.js';
const router = express.Router()

router.route("/checkout/create-checkout-session").post(isAuthenticated, createCheckoutSession)
router.route("/").get(isAuthenticated, getOrders)

export default router;