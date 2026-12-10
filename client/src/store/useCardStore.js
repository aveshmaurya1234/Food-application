import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

export const useCartStore = create()(persist((set) => ({
    cart: [],

    addToCart: (item) => {
        set((state) => {
            const existingItem = state.cart.find((cartItem) => cartItem._id === item._id);
            if (existingItem) {
                // already added in cart then inc quantity
                return {
                    cart: state?.cart.map((cartItem) => cartItem._id === item._id ? { ...cartItem, quantity: cartItem.quantity + 1 } : cartItem)
                };
            } else {
                // add cart
                return {
                    cart: [...state.cart, { ...item, quantity: 1 }]
                }
            }
        })
    },
    incrementQuantity: (id) => {
        set((state) => ({
            cart: state.cart.map((item) => item._id === id ? { ...item, quantity: item.quantity + 1 } : item)
        }))
    },
    decrementQuantity: (id) => {
        set((state) => ({
            cart: state.cart.map((item) => item._id === id && item.quantity > 1 ? { ...item, quantity: item.quantity - 1 } : item)
        }))
    },
    removeFromCart: (id) => {
        set((state) => ({
            cart: state.cart.filter((item) => item._id !== id),
        }))
    },
    clearCart: () => set({ cart: [] }),
    
}),
    {
        name: 'cart-name',
        storage: createJSONStorage(() => localStorage)
    }
))