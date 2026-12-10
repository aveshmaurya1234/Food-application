import React, { useState } from 'react'
import { Button } from './ui/button'
import { Table, TableBody, TableCell, TableFooter, TableHead, TableHeader, TableRow } from './ui/table'
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar'
import { ShoppingCart, Minus, Plus, Trash2, ArrowRight } from "lucide-react";
import CheckoutConFirmPage from './CheckoutConFirmPage'
import { useCartStore } from '@/store/useCardStore'

const Cart = () => {
    const [open, setOpen] = useState(false)

    const {cart, incrementQuantity, decrementQuantity, removeFromCart, clearCart } = useCartStore();

    let totalAmount = cart.reduce((acc, item) => {
        return acc + item.price * item.quantity
    },0)

    const formatPrice = (price) =>
        new Intl.NumberFormat("en-IN", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
    }).format(price);

    // ₹{formatPrice(totalAmount)}
    // ₹{formatPrice(item.price)}

    return (
        <div className="max-w-6xl mx-auto px-4 py-10 md:px-8">

            {/* Header */}
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800 dark:text-white md:text-3xl">Order Summary</h1>
                    <p className="mt-1 pl-4 text-sm text-slate-500 dark:text-slate-400">
                        {cart.length} {cart.length === 1 ? "item" : "items"} in your cart
                    </p>
                </div>

                {cart.length > 0 && (
                    <Button
                        variant="outline" onClick={clearCart}
                        className="rounded-xl border-none bg-[#edf0f6] text-red-500 shadow-[4px_4px_8px_#c5c8ce,-4px_-4px_8px_#ffffff] hover:bg-red-100 dark:bg-slate-900 dark:shadow-[4px_4px_8px_#080d17,-4px_-4px_8px_#1e293b]"
                    >
                        <Trash2 className="mr-2 h-4 w-4" />Clear All
                    </Button>
                )}
            </div>

            {/* Empty Cart */}
            {cart.length === 0 ? (
                <div className="flex flex-col items-center justify-center mt-15 py-10 rounded-3xl bg-[#edf0f6] dark:bg-slate-900 shadow-[8px_8px_16px_#cbd0d9,-8px_-8px_16px_#ffffff] dark:shadow-[8px_8px_16px_#080d16,-8px_-8px_16px_#182438]">
                    <ShoppingCart className="w-16 h-16 text-violet-500 mb-4" />
                    <h3 className="text-xl font-bold text-slate-800 dark:text-white">Your cart is empty!</h3>
                    <p className="text-slate-500 dark:text-slate-400 mt-2">Add some products to get started.</p>
                </div>
            ) : (
                <>
                    {/* Cart Table */}
                    <div className="overflow-x-auto rounded-2xl p-3 bg-[#edf0f6] dark:bg-slate-900 shadow-[8px_8px_16px_#cbd0d9,-8px_-8px_16px_#ffffff] dark:shadow-[8px_8px_16px_#080d16,-8px_-8px_16px_#182438]">
                        <Table>
                            <TableHeader>
                                <TableRow className="border-b border-slate-200 dark:border-slate-800">
                                    <TableHead>Product</TableHead>
                                    <TableHead>Title</TableHead>
                                    <TableHead>Price</TableHead>
                                    <TableHead>Quantity</TableHead>
                                    <TableHead>Total</TableHead>
                                    <TableHead className="text-right">Remove</TableHead>
                                </TableRow>
                            </TableHeader>

                            <TableBody>
                                {cart.map((item) => (
                                    <TableRow key={item._id} className="border-b border-slate-200 dark:border-slate-800">
                                        {/* Product Image */}
                                        <TableCell>
                                            <Avatar className="w-14 h-14 rounded-xl">
                                                <AvatarImage src={item.image} alt={item.title} className="object-cover"/>
                                                <AvatarFallback>{item.title?.slice(0, 2).toUpperCase() || "NA"}</AvatarFallback>
                                            </Avatar>
                                        </TableCell>

                                        {/* Product Title */}
                                        <TableCell className="font-semibold text-slate-800 dark:text-slate-200">{item.title}</TableCell>

                                        {/* Price */}
                                        <TableCell className="font-medium">₹{formatPrice(item.price)}</TableCell>

                                        {/* Quantity */}
                                        <TableCell>
                                            <div className="flex items-center gap-2 w-fit p-1 rounded-full bg-[#edf0f6] dark:bg-slate-900 shadow-[inset_3px_3px_6px_#cbd0d9,inset_-3px_-3px_6px_#ffffff] dark:shadow-[inset_3px_3px_6px_#080d16,inset_-3px_-3px_6px_#182438]">

                                                <Button
                                                    onClick={() => decrementQuantity(item._id)}
                                                    size="icon"
                                                    variant="ghost"
                                                    disabled={item.quantity <= 1}
                                                    className="w-8 h-8 rounded-full hover:bg-violet-300 dark:hover:bg-slate-600"
                                                >
                                                    <Minus size={16} />
                                                </Button>

                                                <span className="w-6 text-center font-bold">{item.quantity}</span>

                                                <Button
                                                    onClick={() => incrementQuantity(item._id)}
                                                    size="icon"
                                                    variant="ghost"
                                                    className="w-8 h-8 rounded-full bg-violet-500 text-white hover:bg-violet-600 hover:text-white"
                                                >
                                                    <Plus size={16} />
                                                </Button>
                                            </div>
                                        </TableCell>

                                        {/* Item Total */}
                                        <TableCell className="font-bold text-violet-600 dark:text-violet-400">
                                            ₹{formatPrice(item.price * item.quantity)}
                                        </TableCell>

                                        {/* Remove */}
                                        <TableCell className="text-right">
                                            <Button
                                                onClick={() => removeFromCart(item._id)}
                                                size="icon"
                                                variant="ghost"
                                                className="rounded-full text-red-500 hover:bg-red-100 hover:text-red-600 dark:hover:bg-red-950"
                                            >
                                                <Trash2 size={18} />
                                            </Button>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>

                            <TableFooter>
                                <TableRow className="text-lg font-bold">
                                    <TableCell colSpan={4}>Grand Total</TableCell>

                                    <TableCell colSpan={2} className="text-right text-violet-600 dark:text-violet-400">
                                        ₹{formatPrice(totalAmount)}
                                    </TableCell>
                                </TableRow>
                            </TableFooter>
                        </Table>
                    </div>

                    {/* Checkout */}
                    <div className="flex justify-end mt-8">
                        <Button
                            onClick={() => setOpen(true)}
                            className="px-8 py-5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-semibold shadow-lg hover:from-violet-700 hover:to-indigo-700"
                        >
                            Proceed to Checkout
                            <ArrowRight className="ml-2" size={18} />
                        </Button>
                    </div>
                </>
            )}

            <CheckoutConFirmPage open={open} setOpen={setOpen} />
        </div>
    );

}

export default Cart