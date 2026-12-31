import axios from "axios";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

const API_END_POINT = "https://food-application-av64.onrender.com/api/v1/order";
axios.defaults.withCredentials=true;

export const useOrderStore = create()(
    persist(
        (set) => ({
            loading: false,
            orders: [],

            createCheckoutSession: async (checkoutSession) => {
                try {
                    set({ loading: true });

                    const response = await axios.post(`${API_END_POINT}/checkout/create-checkout-session`,checkoutSession);
                    const sessionUrl = response.data.session?.url;
                    if (!sessionUrl) {
                        throw new Error("Stripe checkout URL not found");
                    }

                    window.location.href = sessionUrl;

                } catch (error) {
                    console.log("Checkout Error:", error);
                    throw error;

                } finally {
                    set({ loading: false });
                }
            },

            getOrderDetails: async () => {
                try {
                    set({ loading: true });

                    const response = await axios.get(`${API_END_POINT}/`);
                    set({orders:response.data.orders})

                } catch (error) {
                    console.log(error);
                    throw error;

                } finally {
                    set({ loading: false });
                } 
            }
        }),
        {
            name: "order-name",
            storage: createJSONStorage(() => localStorage),

            // Only persist orders, not loading
            partialize: (state) => ({
                orders: state.orders
            })
        }
    )
);