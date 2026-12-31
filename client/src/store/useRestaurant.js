import axios from "axios";
import { toast } from "sonner";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

const API_END_POINT = "https://food-application-av64.onrender.com/api/v1/restaurant";
axios.defaults.withCredentials=true;
 
export const useRestaurantStore = create()(persist((set, get) => ({
    restaurant:null,
    searchTextRestaurant:null,
    appliedFilter : [],
    appliedCategory: [],
    loading:false,
    statusLoading: false,
    singleRestaurant:null,
    restaurantOrder: [],
    
    createRestaurant: async(formdata) => {
        try{
            set({loading:true})
            const response = await axios.post(`${API_END_POINT}/`, formdata, {
                headers:{
                    'Content-Type':'multipart/form-data'
                }
            })
            if(response.data.success){
                toast.success(response.data.message)
                set({restaurant: response.data.restaurant,});
            }
        } catch (error) {
            toast.error(error.response?.data?.message || error.message || "Something went wrong.");
            throw error;
        } finally {
            set({ loading: false });
        }
    },
    
    getRestaurant: async () => {
        try {
            set({ loading: true });

            const response = await axios.get(`${API_END_POINT}/`);

            if (response.data.success) {
                set({restaurant: response.data.restaurant || null});
            }

        } catch (error) {
            if (error.response?.status === 404) {
                set({ restaurant: null });
                return;
            }

            console.error("Get restaurant error:", error);
            toast.error(error.response?.data?.message || "Unable to load restaurant.");

        } finally {
            set({ loading: false });
        }
    },

    updateRestaurant: async(formdata) => {
        try{
            set({loading:true})
            const response = await axios.put(`${API_END_POINT}/`, formdata, {
                headers:{
                    'Content-Type':'multipart/form-data'
                }
            })
            if(response.data.success){
                toast.success(response.data.message)
                set({restaurant: response.data.restaurant,});
            }
        }catch (error) {
            toast.error(error.response?.data?.message || error.message || "Something went wrong.");
            throw error;
        } finally {
            set({ loading: false });
        }
    },

    searchRestaurant: async (
        searchText = "",
        searchQuery = "",
        selectedCuisines = [],
        selectedCategories = []
    ) => {
        try {
            set({ loading: true });

            const params = new URLSearchParams();

            params.set("searchQuery", searchQuery || "");
            params.set("selectedCuisines", selectedCuisines.join(","));
            params.set("selectedCategories", selectedCategories.join(","));

            const response = await axios.get(`${API_END_POINT}/search/${encodeURIComponent(searchText || "")}?${params.toString()}`);

            if (response.data.success) {
                set({ searchTextRestaurant: response.data});
            }

        } catch (error) {
            console.error("Search error:", error);
            set({ searchTextRestaurant: { data: [] }});
            toast.error(error.response?.data?.message || "Unable to search restaurants");

        } finally {
            set({ loading: false });
        }
    },

    addMenuToRestaurant: (newMenu) => {
        set((state) => ({
            restaurant: state.restaurant
            ? {...state.restaurant, menus: [...(state.restaurant.menus || []), newMenu], }
            : state.restaurant,
        }))
    },

    updateMenuToRestaurant: (updatedMenu) => {
        set((state) => ({
            restaurant: state.restaurant ? 
                {
                    ...state.restaurant,
                    menus: (state.restaurant.menus || []).map((item) =>
                        item._id === updatedMenu._id ? updatedMenu : item
                    ),
                } 
                : state.restaurant,
        }))
    },

    filterMenuToRestaurant: (menuId) =>{
        set((state) => ({
            restaurant: state.restaurant
            ? {
                ...state.restaurant,
                menus: state.restaurant.menus.filter((item) => item._id !== menuId),
            }
            : state.restaurant,
        }))
    },

    setAppliedFilter: (filters) => set({ appliedFilter: filters }),

    resetAppliedFilter: () => set({ appliedFilter: [] }),

    setAppliedCategory: (categories) => set({ appliedCategory: categories }),

    resetAppliedCategory: () => set({ appliedCategory: [] }),

    getSingleRestaurant: async (restaurantId) => {
        try {
            set({ singleRestaurant: null });

            const response = await axios.get(`${API_END_POINT}/${restaurantId}`);

            if (response.data.success) {
                set({ singleRestaurant: response.data.restaurant });
            }

            return response.data.restaurant;

        } catch (error) {
            set({ singleRestaurant: null });

            toast.error(error.response?.data?.message ||"Unable to load restaurant.");
            throw error;
        }
    },

    toggleRestaurantStatus: async (restaurantId, isOpen) => {
        try {
            set({ statusLoading: true });

            const response = await axios.patch(`${API_END_POINT}/${restaurantId}/status`,{ isOpen });

            if (response.data.success) {
                const updatedRestaurant = response.data.restaurant;

                set((state) => ({
                    restaurant: state.restaurant?._id === restaurantId ? updatedRestaurant : state.restaurant,

                    singleRestaurant: state.singleRestaurant?._id === restaurantId ? updatedRestaurant : state.singleRestaurant,

                    statusLoading: false,
                }));

                toast.success(response.data.message || "Restaurant status updated!");

                return true;
            }

            set({ statusLoading: false });
            return false;

        } catch (error) {
            set({ statusLoading: false });
            toast.error( error.response?.data?.message || "Failed to update restaurant status.");
            return false;
        }
    },

    // ==========================================
    // GET RESTAURANT ORDERS
    // ==========================================

    getRestaurantOrders: async () => {
        try {
            set({ loading: true });

            const response = await axios.get(`${API_END_POINT}/order`);

            if (response.data.success) {
                set({restaurantOrder: response.data.orders || [],});
            }

            return response.data.orders || [];

        } catch (error) {
            console.error("Get restaurant orders:", error);

            // 404 ko normal empty state ki tarah handle karo
            if (error.response?.status === 404) {
                set({ restaurantOrder: [] });
                return [];
            }

            // Baaki genuine errors par toast show karo
            toast.error(error.response?.data?.message || "Unable to load restaurant orders.");
            return [];

        } finally {
            set({ loading: false });
        }
    },

    // ==========================================
    // UPDATE ORDER STATUS
    // ==========================================

    updateRestaurantOrder: async (orderId, status) => {
        try {
            set({ statusLoading: true });

            const response = await axios.patch(`${API_END_POINT}/order/${orderId}/status`,{ status });

            if (response.data.success) {
                const updatedOrder = response.data.order;

                set((state) => ({
                    restaurantOrder:state.restaurantOrder.map((order) => 
                        order._id === orderId ? updatedOrder: order
                    ),
                }));

                toast.success(response.data.message);

                return updatedOrder;
            }

            return null;

        } catch (error) {
            console.error("Update order status:",error);
            toast.error(error.response?.data?.message ||"Unable to update order status.");
            return null;

        } finally {
            set({statusLoading: false,});
        }
    },
    
}),{
    name: "restaurant-name",
    storage: createJSONStorage(() => localStorage),

    partialize: (state) => ({
        restaurant: state.restaurant,
        appliedFilter: state.appliedFilter,
        appliedCategory: state.appliedCategory,
    }),

    merge: (persistedState, currentState) => ({
        ...currentState,
        ...persistedState,

        appliedFilter: Array.isArray(persistedState?.appliedFilter)
            ? persistedState.appliedFilter
            : [],

        appliedCategory: Array.isArray(persistedState?.appliedCategory)
            ? persistedState.appliedCategory
            : [],
    }),
}))