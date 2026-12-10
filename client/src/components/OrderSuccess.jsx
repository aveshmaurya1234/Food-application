import React, { useEffect } from "react";
import { Separator } from "./ui/separator";
import { Link } from "react-router-dom";
import { Button } from "./ui/button";
import {
    CheckCircle2,
    IndianRupee,
    ShoppingBag,
    ArrowRight,
} from "lucide-react";
import { useOrderStore } from "@/store/userOrderStore";


const OrderSuccess = () => {
    const {orders, getOrderDetails} = useOrderStore()

    const formatOrderStatus = (status) => {
        const labels = {
            pending: "Pending",
            confirmed: "Confirmed",
            preparing: "Preparing",
            outfordelivery: "Out For Delivery",
            delivered: "Delivered",
            cancelled: "Cancelled",
        };

        return labels[status] || status;
    };

    useEffect(() => {
        getOrderDetails();
    }, [getOrderDetails]);

    if (orders.length === 0) {
        return (
            <div className="flex justify-center mt-40 px-4 bg-[#edf0f6] dark:bg-slate-950">
                <div className="w-full max-w-md p-6 text-center rounded-3xl bg-[#edf0f6] dark:bg-slate-900 shadow-[8px_8px_16px_#c8cbd1,-8px_-8px_16px_#ffffff] dark:shadow-[8px_8px_16px_#080d17,-8px_-8px_16px_#18243a]">

                    <h1 className="text-2xl font-bold text-slate-700 dark:text-slate-200">Order not found!</h1>
                    <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">We couldn't find your order details.</p>

                    <Link to="/cart">
                        <Button className="mt-6 w-full rounded-xl py-5 text-white font-semibold bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 shadow-lg shadow-violet-500/20">
                            Continue Shopping
                        </Button>
                    </Link>
                </div>
            </div>
        );
    } 

    return (
        <div className="min-h-screen flex items-center justify-center bg-[#edf0f6] dark:bg-slate-950 px-4 py-10">

            <div className="w-full max-w-lg rounded-3xl bg-[#edf0f6] dark:bg-slate-900 p-6 shadow-[10px_10px_20px_#cbd0d9,-10px_-10px_20px_#ffffff] dark:shadow-[10px_10px_20px_#080d18,-10px_-10px_20px_#1c293e]">

                {/* Order Status */}
                <div className="flex flex-col items-center mb-5">

                    {/* Logo */}
                    <img
                        src="../../../Fast Food Delivery Scooter Banner.png"
                        alt="FoodMitra Logo" className="w-55 md:w-80 object-contain"
                    />
                    <h1 className="text-2xl sm:text-3xl font-bold text-slate-800 dark:text-slate-100">Order Status!</h1>
                    <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Thank you for shopping with FoodMitra.</p>
                </div>

                {/* Order Summary */}
                <div className="mb-7">
                    <div className="flex items-center gap-2 mb-3">
                        <ShoppingBag size={20} className="text-violet-600 dark:text-violet-400"/>
                        <h2 className="text-lg font-bold text-slate-800 dark:text-slate-100">Order Summary</h2>
                    </div>

                    <div className="rounded-2xl p-4 bg-[#edf0f6] dark:bg-slate-900 shadow-[inset_5px_5px_10px_#cbd0d9,inset_-5px_-5px_10px_#ffffff] dark:shadow-[inset_5px_5px_10px_#080d18,inset_-5px_-5px_10px_#1c293e]">

                        {/* Product */}
                        {orders.map((order, index) => (
                            // <div key={order._id} className={` {}  mb-5 p-2 shadow-[4px_4px_8px_#cbd0d9,-4px_-4px_8px_#ffffff] dark:shadow-[4px_4px_8px_#080d17,-4px_-4px_8px_#182438] `}>
                            <div
                                key={order._id}
                                className={`mb-5 p-2 px-4 shadow-[4px_4px_8px_#cbd0d9,-4px_-4px_8px_#ffffff] dark:shadow-[4px_4px_8px_#080d17,-4px_-4px_8px_#182438]
                                    ${index === 0 && index === orders.length - 1 ? "rounded-t-xl rounded-b-xl" : index === 0 ? "rounded-t-xl" : index === orders.length - 1 ? "rounded-b-xl" : ""}
                                `}
                                >
                                {order.cartItems.map((item) => (
                                    <div key={item._id}>
                                        <div className="flex items-center justify-between gap-3">
                                            <div className="flex items-center gap-4 min-w-0">
                                                <div className="w-16 h-16 shrink-0 rounded-xl overflow-hidden shadow-[4px_4px_8px_#cbd0d9,-4px_-4px_8px_#ffffff] dark:shadow-[4px_4px_8px_#080d18,-4px_-4px_8px_#1c293e]">
                                                    <img alt={item.name} src={item.image} className="w-full h-full object-cover"/>
                                                </div>

                                                <div className="min-w-0">
                                                    <h3 className="font-semibold text-slate-800 dark:text-slate-100">{item.name}</h3>
                                                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Quantity: {item.quantity}</p>
                                                </div>
                                            </div>

                                            <div className="font-bold text-slate-800 dark:text-white shrink-0">
                                                ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                                            </div>
                                        </div>

                                        <Separator className="my-4 bg-slate-300/70 dark:bg-slate-700" />

                                    </div>    
                                ))} 

                                 {/* Payment Method */}
                                <div className="flex items-center justify-between">
                                    <span className="text-sm font-semibold text-slate-500 dark:text-slate-300">Payment Method</span>

                                    <p className="text-sm font-semibold text-slate-700 dark:text-white">
                                        {order.paymentMethod}
                                    </p>
                                </div>

                                {/* paymentStatus */}
                                <div className="flex items-center justify-between">
                                    <span className="text-sm font-semibold text-slate-500 dark:text-slate-300">Payment Status</span>

                                    <p
                                        className={`text-sm font-semibold ${
                                            order.paymentStatus === "paid"
                                                ? "text-green-600 dark:text-green-400" : order.paymentStatus === "failed"
                                                ? "text-red-600 dark:text-red-400" : "text-amber-600 dark:text-amber-400"
                                        }`}
                                    >
                                        {order.paymentStatus === "paid" 
                                            ? "Paid" : order.paymentStatus === "failed" 
                                            ? "Failed" : order.paymentStatus === "refunded" 
                                            ? "Refunded" : "Pending"
                                        }
                                    </p>
                                </div>
                                 
                                {/* Order */}
                                <div className="flex items-center justify-between">
                                    <span className="text-sm font-semibold text-slate-500 dark:text-slate-300">Order</span>

                                    <span
                                        className={`text-sm font-semibold
                                            ${
                                                order.status === "delivered"
                                                    ? "text-green-600 dark:text-green-400" : order.status === "cancelled"
                                                    ? "text-red-600 dark:text-red-400": "text-violet-600 dark:text-violet-400"
                                            }
                                        `}
                                    >
                                        {formatOrderStatus(order.status)}
                                    </span> 
                                </div>                      

                                {/* Total */}
                                <div className="flex items-center justify-between">
                                    <span className="font-semibold text-slate-600 dark:text-slate-300">Total Amount</span>

                                    <div className="flex items-center text-xl font-bold text-violet-600 dark:text-violet-400">
                                        <IndianRupee size={18} /> <span>{order.totalAmount}</span>
                                    </div>
                                </div>

                            </div>
                        ))}
                        
                    </div>
                </div>

                {/* Continue Shopping */}
                <Link to="/cart" className="block">
                    <Button className="w-full h-10 rounded-xl text-white font-semibold text-base bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 shadow-[5px_5px_12px_#cbd0d9,-5px_-5px_12px_#ffffff] dark:shadow-[5px_5px_12px_#080d18,-5px_-5px_12px_#1c293e] transition-all duration-300">
                        Continue Shopping <ArrowRight size={18} className="ml-2" />
                    </Button>
                </Link>

                <p className="text-center text-xs text-slate-400 dark:text-slate-500 mt-5">Thank you for choosing FoodMitra ❤️</p>

            </div>
        </div>
    );
};

export default OrderSuccess;