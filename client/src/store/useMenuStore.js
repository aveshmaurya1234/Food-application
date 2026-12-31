import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import axios from "axios";
import { toast } from "sonner";
import { useRestaurantStore } from "./useRestaurant";

const API_END_POINT = "https://food-application-av64.onrender.com/api/v1/menu";
axios.defaults.withCredentials=true;

export const useMenuStore = create()(persist((set) => ({
    loading: false,
    menu: null,
    availabilityLoadingId: null,

    // CREATE MENU
    createMenu: async (formdata) => {
        try {
            set({ loading: true });

            const { data } = await axios.post(`${API_END_POINT}/`,formdata);

            if (!data.success) return false;
            
            set({ menu: data.menu });

            useRestaurantStore.getState().addMenuToRestaurant(data.menu);

            toast.success(data.message);
            return true;
            
        } catch (error) {
            console.error("Create menu error:", error);
            toast.error(error.response?.data?.message || "Failed to create menu");
            return false;

        } finally {
            set({ loading: false });
        }
    },

    // EDIT MENU
    editMenu: async (menuId, formdata) => {
        try {
            set({ loading: true });

            const { data } = await axios.put(`${API_END_POINT}/edit/${menuId}`,formdata);

            if (!data.success) return false;
            toast.success(data.message);
            set({ menu: data.menu });

            useRestaurantStore.getState().updateMenuToRestaurant(data.menu);

            return true;
        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to update menu");
            return false;
        } finally {
            set({ loading: false });
        }
    },
        
    // DELETE MENU
    deleteMenu: async (menuId) => {
        try {
            set({ loading: true });

            const { data } = await axios.delete(`${API_END_POINT}/delete/${menuId}`);

            if (!data.success) return false;
            toast.success(data.message);

            useRestaurantStore.getState().filterMenuToRestaurant(menuId);

            return true;
        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to delete menu");
            return false;
        } finally {
            set({ loading: false });
        }
    },

    // TOGGLE AVAILABILITY
    toggleMenuAvailability: async (menuId) => {
        try {
            set({ availabilityLoadingId: menuId });

            const { data } = await axios.patch(`${API_END_POINT}/${menuId}/availability`);

            if (!data.success) return false;
            const updatedMenu = data.menu;

            // Update menu in restaurant Zustand store
            useRestaurantStore.setState((state) => ({
                restaurant: state.restaurant
                ? {
                    ...state.restaurant,
                        menus: state.restaurant.menus.map((item) =>
                            item._id === updatedMenu._id ? updatedMenu : item
                        ),
                    }
                : state.restaurant,
            }));

            set({ menu: updatedMenu });
            toast.success(data.message);

            return true;
        } catch (error) {
            toast.error(error.response?.data?.message ||"Failed to update menu availability");
            return false;
        } finally {
            set({ availabilityLoadingId: null });
        }
    },            
}),
    {
        name: "menu-name",
        storage: createJSONStorage(() => localStorage),
        // Persist only data, not loading flags or functions.
        partialize: (state) => ({
            menu: state.menu,
        }),
    }
));