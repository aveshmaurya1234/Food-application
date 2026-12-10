import React, { useState } from 'react'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogTitle } from './ui/dialog'
import { Button } from './ui/button'
import { Label } from './ui/label'
import { Input } from './ui/input'
import { useUserStore } from '@/store/userUserStore'
import { useCartStore } from '@/store/useCardStore'
import { useRestaurantStore } from '@/store/useRestaurant'
import { useOrderStore } from '@/store/userOrderStore'

const CheckoutConFirmPage = ({open, setOpen}) => {
  const {user} = useUserStore()
  const {cart} = useCartStore()
  const {restaurant} = useRestaurantStore()
  const {createCheckoutSession, loading} = useOrderStore()
  const [formData, setFormData] = useState({
    name:user?.fullname || "", 
    email:user?.email || "", 
    address:user?.address || "", 
    contact:user?.contact || "",
    city:user?.city || "", 
    country:user?.country || "", 
  })

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev, [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault()
    try{
      const checkoutData = {
        cartItems: cart.map((cartItem) => ({
          menuId: cartItem._id,
          name: cartItem.title,
          image: cartItem.image,
          price: cartItem.price,
          quantity: cartItem.quantity
        })),
        deliveryDetails: formData,
        restaurantId: restaurant?._id,      
      }
      await createCheckoutSession(checkoutData)
    }catch(error){
      console.log("checkOutSession", error)
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>  
      <DialogContent className="max-w-2xl max-h-[90vh] mt-4 overflow-y-auto rounded-2xl p-6 border border-slate-200 dark:border-slate-800 bg-[#edf0f6] dark:bg-slate-900 shadow-[8px_8px_16px_#cbd0d9,-8px_-8px_16px_#ffffff] dark:shadow-[8px_8px_16px_#080d16,-8px_-8px_16px_#182438]">

        <DialogTitle className="text-xl font-bold text-slate-800 dark:text-white">Review Your Order</DialogTitle>

        <DialogDescription className="text-sm leading-relaxed text-slate-500 dark:text-slate-400">
          Please review your delivery details before proceeding to payment.Make sure all the information is correct.
        </DialogDescription>

        <form onSubmit={handleSubmit} className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {/* Name */}
          <div className="space-y-2">
            <Label htmlFor="name" className="text-slate-700 dark:text-slate-300">Full Name</Label>
            <Input
              type="text"
              id="name"
              name="name"
              placeholder="Enter your full name"
              value={formData.name}
              onChange={handleChange}
              required
              className="border-0 bg-[#edf0f6] shadow-[inset_3px_3px_6px_#cbd0da,inset_-3px_-3px_6px_#ffffff] focus-visible:ring-2 focus-visible:ring-violet-500 dark:bg-slate-800 dark:text-white dark:shadow-[inset_3px_3px_6px_#080d18,inset_-3px_-3px_6px_#182338]"
            />
          </div>

          {/* Email */}
          <div className="space-y-2">
            <Label htmlFor="email" className="text-slate-700 dark:text-slate-300">Email Address</Label>
            <input
                  type="email"
                  id="email"
                  disabled
                  name="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  className="w-full rounded-md  px-3 py-2 text-sm text-gray-500 dark:text-white border-0 bg-[#edf0f6] dark:bg-slate-800 shadow-[inset_3px_3px_6px_#cbd0da,inset_-3px_-3px_6px_#ffffff] dark:shadow-[inset_3px_3px_6px_#080d18,inset_-3px_-3px_6px_#182338] cursor-not-allowed"
                  // className=" mt-1 bg-transparent text-slate-500 outline-none "
              />
          </div>

          {/* Contact */}
          <div className="space-y-2">
            <Label htmlFor="contact" className="text-slate-700 dark:text-slate-300">Contact Number</Label>
            <Input
              type="tel"
              id="contact"
              name="contact"
              placeholder="Enter your contact number"
              value={formData.contact}
              onChange={handleChange}
              required
              className="border-0 bg-[#edf0f6] shadow-[inset_3px_3px_6px_#cbd0da,inset_-3px_-3px_6px_#ffffff] focus-visible:ring-2 focus-visible:ring-violet-500 dark:bg-slate-800 dark:text-white dark:shadow-[inset_3px_3px_6px_#080d18,inset_-3px_-3px_6px_#182338]"
            />
          </div>

          {/* Address */}
          <div className="space-y-2">
            <Label htmlFor="address" className="text-slate-700 dark:text-slate-300">Address</Label>
            <Input
              type="text"
              id="address"
              name="address"
              placeholder="House no., street, area"
              value={formData.address}
              onChange={handleChange}
              required
              className="border-0 bg-[#edf0f6] shadow-[inset_3px_3px_6px_#cbd0da,inset_-3px_-3px_6px_#ffffff] focus-visible:ring-2 focus-visible:ring-violet-500 dark:bg-slate-800 dark:text-white dark:shadow-[inset_3px_3px_6px_#080d18,inset_-3px_-3px_6px_#182338]"
            />
          </div>

          {/* City */}
          <div className="space-y-2">
            <Label htmlFor="city" className="text-slate-700 dark:text-slate-300">City</Label>
            <Input
              type="text"
              id="city"
              name="city"
              placeholder="Enter your city"
              value={formData.city}
              onChange={handleChange}
              required
              className="border-0 bg-[#edf0f6] shadow-[inset_3px_3px_6px_#cbd0da,inset_-3px_-3px_6px_#ffffff] focus-visible:ring-2 focus-visible:ring-violet-500 dark:bg-slate-800 dark:text-white dark:shadow-[inset_3px_3px_6px_#080d18,inset_-3px_-3px_6px_#182338]"
            />
          </div>

          {/* Country */}
          <div className="space-y-2">
            <Label htmlFor="country" className="text-slate-700 dark:text-slate-300">Country</Label>
            <Input
              type="text"
              id="country"
              name="country"
              placeholder="Enter your country"
              value={formData.country}
              onChange={handleChange}
              required
              className="border-0 bg-[#edf0f6] shadow-[inset_3px_3px_6px_#cbd0da,inset_-3px_-3px_6px_#ffffff] focus-visible:ring-2 focus-visible:ring-violet-500 dark:bg-slate-800 dark:text-white dark:shadow-[inset_3px_3px_6px_#080d18,inset_-3px_-3px_6px_#182338]"
            />
          </div>

          {/* Footer */}
          <DialogFooter className="col-span-1 mt-3 sm:col-span-2">
            <Button
              type="submit" disabled={loading}
              className="w-full bg-gradient-to-r from-violet-600 to-indigo-600 font-semibold text-white shadow-lg hover:from-violet-700 hover:to-indigo-700"
            >
              {loading ? "Please wait..." : "Continue To Payment"}
            </Button>
          </DialogFooter>
          
        </form>
      </DialogContent>
    </Dialog>
  );
}

export default CheckoutConFirmPage