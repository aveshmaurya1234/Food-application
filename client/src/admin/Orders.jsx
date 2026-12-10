import React, { useEffect } from "react";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  ShoppingBag,
  MapPin,
  IndianRupee,
  Package,
  CalendarDays,
  Clock3,
} from "lucide-react";
import { useRestaurantStore } from "@/store/useRestaurant";

const Orders = () => {
    const {restaurantOrder, getRestaurantOrders, updateRestaurantOrder } = useRestaurantStore();

    useEffect(() => {
        getRestaurantOrders()
    }, [])

    const handleStatusChange = async (orderId, status) => {
        await updateRestaurantOrder(orderId, status);
    };

    const orderStatus = [
        {value: "pending", label: "Pending"},
        {value: "confirmed", label: "Confirmed"},
        {value: "preparing", label: "Preparing"},
        {value: "outfordelivery", label: "Out For Delivery"},
        {value: "delivered", label: "Delivered"},
        {value: "cancelled", label: "Cancelled"},
    ];
    const getStatusStyle = (status) => {
        const styles = {
            pending:"text-amber-600 bg-amber-200 dark:bg-amber-500/10 dark:text-amber-400",
            confirmed:"text-blue-600 bg-blue-200 dark:bg-blue-500/10 dark:text-blue-400",
            preparing:"text-violet-600 bg-violet-200 dark:bg-violet-500/10 dark:text-violet-400",
            outfordelivery:"text-orange-600 bg-orange-200 dark:bg-orange-500/10 dark:text-orange-400",
            delivered:"text-green-600 bg-green-200 dark:bg-green-500/10 dark:text-green-400",
            cancelled:"text-red-600 bg-red-200 dark:bg-red-500/10 dark:text-red-400",
        };

        return styles[status] || styles.pending;
    };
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

    return (
        <div className="min-h-screen bg-[#edf0f6] dark:bg-slate-950 px-4 sm:px-6 py-8 sm:py-10">
            <div className="max-w-5xl mx-auto">

                {/* Header */}
                <div className="mb-8 sm:mb-10">
                    <div className="flex items-center gap-3 mb-2">
                        <div className="w-12 h-12 shrink-0 rounded-2xl flex items-center justify-center bg-[#edf0f6] dark:bg-slate-900 shadow-[5px_5px_10px_#c8cbd1,-5px_-5px_10px_#ffffff] dark:shadow-[5px_5px_10px_#080d17,-5px_-5px_10px_#18243a]">
                            <ShoppingBag className="text-violet-600" size={23} />
                        </div>

                        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-800 dark:text-white">Orders Overview</h1>
                    </div>

                    <p className="text-sm text-slate-500 dark:text-slate-400 ml-1">Manage and track your customer orders easily.</p>
                </div>

                {/* Orders List */}
                <div className="space-y-6">

                    {restaurantOrder.length === 0 && (
                        <div className="rounded-3xl p-10 text-center bg-[#edf0f6] dark:bg-slate-900 shadow-[inset_5px_5px_10px_#c8cbd1,inset_-5px_-5px_10px_#ffffff] dark:shadow-[inset_5px_5px_10px_#080d17,inset_-5px_-5px_10px_#18243a]">
                            <ShoppingBag size={35} className="mx-auto mb-3 text-violet-600"/>
                            <h3 className="font-bold text-slate-800 dark:text-white">No Orders Found</h3>
                            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Your orders will appear here.</p>
                        </div>
                    )}

                    {restaurantOrder.map((order) => ( 
                        <div key={order._id} className="rounded-3xl p-5 sm:p-7 bg-[#edf0f6] dark:bg-slate-900 border border-white/60 dark:border-slate-800 shadow-[8px_8px_16px_#c8cbd1,-8px_-8px_16px_#ffffff] dark:shadow-[8px_8px_16px_#080d17,-8px_-8px_16px_#18243a] transition-all duration-300">
                            {/* Order Header */}
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-7">
                                <div className="flex items-center gap-3">
                                    <div className="w-11 h-11 shrink-0 rounded-xl flex items-center justify-center bg-[#edf0f6] dark:bg-slate-800 shadow-[inset_4px_4px_8px_#c8cbd1,inset_-4px_-4px_8px_#ffffff] dark:shadow-[inset_4px_4px_8px_#080d17,inset_-4px_-4px_8px_#18243a]">
                                        <Package className="text-violet-600" size={21} />
                                    </div>

                                    <div>
                                        <h2 className="text-lg font-bold text-slate-800 dark:text-white">{order.deliveryDetails.name}</h2>
                                        <p className="text-xs text-slate-500 dark:text-slate-400">Order ID: {order._id}</p>
                                    </div>
                                </div>

                                <span className={`w-fit px-4 py-2 rounded-full text-xs font-bold ${getStatusStyle(order.status)}`}>
                                    {formatOrderStatus(order.status)}
                                </span>
                            </div>

                            {/* Order Details */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">

                                {/* Delivery Address */}
                                <div className="flex items-start gap-3 p-2 px-4 rounded-2xl bg-[#edf0f6] dark:bg-slate-900 shadow-[inset_4px_4px_8px_#c8cbd1,inset_-4px_-4px_8px_#ffffff] dark:shadow-[inset_4px_4px_8px_#080d17,inset_-4px_-4px_8px_#18243a]">
                                    <MapPin size={20} className="text-violet-600 mt-1 shrink-0"/>

                                    <div className="min-w-0">
                                        <p className="text-xs text-slate-500 dark:text-slate-400">Delivery Address</p>
                                        <p className="text-sm font-medium text-slate-700 dark:text-slate-200 break-words">
                                            {order.deliveryDetails.address}, {order.deliveryDetails.city}, {order.deliveryDetails.country}
                                        </p>
                                    </div>
                                </div>

                                {/* Amount */}
                                <div className="flex items-center gap-3 p-2 px-4 rounded-2xl bg-[#edf0f6] dark:bg-slate-900 shadow-[inset_4px_4px_8px_#c8cbd1,inset_-4px_-4px_8px_#ffffff] dark:shadow-[inset_4px_4px_8px_#080d17,inset_-4px_-4px_8px_#18243a]">
                                    <IndianRupee size={21} className="text-violet-600 shrink-0"/>

                                    <div>
                                        <p className="text-xs text-slate-500 dark:text-slate-400">Total Amount</p>
                                        <p className="text-lg font-bold text-slate-800 dark:text-white">₹{order.totalAmount}</p>
                                    </div>
                                </div>                             

                                {/* paymentStatus */}
                                <div className="flex items-center gap-3 p-4 rounded-2xl bg-[#edf0f6] dark:bg-slate-900 shadow-[inset_4px_4px_8px_#c8cbd1,inset_-4px_-4px_8px_#ffffff] dark:shadow-[inset_4px_4px_8px_#080d17,inset_-4px_-4px_8px_#18243a]">
                                    <div>
                                        <p className="text-xs text-slate-500 dark:text-slate-400">Payment</p>

                                        <p
                                            className={`text-sm font-bold ${
                                                order.paymentStatus === "paid"
                                                    ? "text-green-600 dark:text-green-400"
                                                    : order.paymentStatus === "failed"
                                                    ? "text-red-600 dark:text-red-400"
                                                    : "text-amber-600 dark:text-amber-400"
                                            }`}
                                        >
                                            {order.paymentStatus === "paid" ? "Paid"
                                                : order.paymentStatus === "failed" ? "Failed"
                                                : order.paymentStatus === "refunded" ? "Refunded": "Pending"
                                            }
                                        </p>
                                    </div>
                                </div>

                                {/* Payment Method */}
                                <div className="flex items-center gap-3 p-4 rounded-2xl bg-[#edf0f6] dark:bg-slate-900 shadow-[inset_4px_4px_8px_#c8cbd1,inset_-4px_-4px_8px_#ffffff] dark:shadow-[inset_4px_4px_8px_#080d17,inset_-4px_-4px_8px_#18243a]">
                                    <div>
                                        <p className="text-xs text-slate-500 dark:text-slate-400">Payment Method</p>
                                        <p className="text-sm font-bold text-slate-700 dark:text-white">
                                            {order.paymentMethod}
                                        </p>
                                    </div>
                                </div>

                                {/* Order Date */}
                                <div className="flex items-center gap-3 p-2 px-4 rounded-2xl bg-[#edf0f6] dark:bg-slate-900 shadow-[inset_4px_4px_8px_#c8cbd1,inset_-4px_-4px_8px_#ffffff] dark:shadow-[inset_4px_4px_8px_#080d17,inset_-4px_-4px_8px_#18243a]">
                                    <CalendarDays size={20} className="text-violet-600 shrink-0"/>

                                    <div>
                                        <p className="text-xs text-slate-500 dark:text-slate-400 ">Order Date</p>
                                        <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                                            {new Date(order.createdAt).toLocaleDateString("en-IN", {day: "2-digit", month: "short", year: "numeric",})}
                                        </p>
                                    </div>
                                </div>

                                {/* Update Status */}
                                <div className="space-y-2">
                                    <Label className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">Update Order Status</Label>
                               
                                    <Select
                                        value={order.status}
                                        onValueChange={(newStatus) =>handleStatusChange(order._id, newStatus)}
                                    >
                                        <SelectTrigger className="w-full h-12 rounded-xl border-0 bg-[#edf0f6] dark:bg-slate-800 text-slate-700 dark:text-white shadow-[inset_5px_5px_10px_#c8cbd1,inset_-5px_-5px_10px_#ffffff] dark:shadow-[inset_5px_5px_10px_#080d17,inset_-5px_-5px_10px_#18243a] focus:ring-2 focus:ring-violet-500">
                                            <SelectValue placeholder="Select Status" />
                                        </SelectTrigger>

                                        <SelectContent className="rounded-xl border border-slate-200 dark:border-slate-700 bg-[#edf0f6] dark:bg-slate-900">
                                            <SelectGroup>
                                                {orderStatus.map((status) => (
                                                    <SelectItem
                                                        key={status.value} value={status.value}
                                                        className="rounded-lg cursor-pointer focus:bg-violet-100 dark:focus:bg-slate-800"
                                                    >
                                                        {status.label}
                                                    </SelectItem>
                                                ))}
                                            </SelectGroup>
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>

                            {/* Footer */}
                            <div className="flex items-center gap-2 mt-6 pt-5 border-t border-slate-200 dark:border-slate-800">
                                <Clock3 size={15} className="text-violet-600" />
                                <p className="text-xs text-slate-500 dark:text-slate-400">Order status can be updated from the dropdown.</p>
                            </div>
                        </div>
                    ))}

                </div>
            </div>
        </div>
    );
};

export default Orders;