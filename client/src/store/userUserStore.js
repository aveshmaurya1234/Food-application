import axios from "axios";
import { toast } from "sonner";
import { create } from "zustand";

const API_END_POINT = "https://food-application-av64.onrender.com/api/v1/user";
axios.defaults.withCredentials = true;

export const useUserStore = create((set) => ({
    user: null,
    isAuthenticated: false,
    isCheckingAuth: true,
    loading:false,

    // SIGNUP
    signup: async (input) => {
        set({ loading: true });

        try {
            const response = await axios.post(`${API_END_POINT}/signup`, input );

            if (response.data.success) {
                toast.success(response.data.message);
                return response.data;
            }

            throw new Error(response.data.message);

        } catch (error) {
            const message = error.response?.data?.message || error.message || "Signup failed. Please try again.";
            toast.error(message);
            throw error;

        } finally {
            set({ loading: false });
        }
    },

    // LOGIN
    login: async (input) => {
        set({ loading: true });

        try {
            const response = await axios.post(`${API_END_POINT}/login`,input);

            if (response.data.success) {
                set({ user: response.data.user, isAuthenticated: true});
                toast.success(response.data.message);
                return response.data;
            }

            throw new Error(response.data.message);

        } catch (error) {
            const message = error.response?.data?.message || error.message || "Login failed. Please try again.";
            toast.error(message);
            throw error;

        } finally {
            set({ loading: false });
        }
    },

    // VERIFY EMAIL
    verifyEmail: async (email, otp) => {
        set({ loading: true });

        try {
            const response = await axios.post(`${API_END_POINT}/verify-email`,{email, otp});

            if (response.data.success) {
                set({ user: response.data.user, isAuthenticated: true });
                toast.success(response.data.message);
                return response.data;
            }

            throw new Error(response.data.message);

        } catch (error) {
            const message = error.response?.data?.message || error.message || "Email verification failed.";
            toast.error(message);
            throw error;

        } finally {
            set({ loading: false });
        }
    },

    // RESEND EMAIL
    resendOtp: async (email) => {
        try {
            const response = await axios.post(`${API_URL}/resend-otp`,{ email });

            if (response.data.success) {
                toast.success(response.data.message);
                return response.data;
            }

            throw new Error(response.data.message);

        } catch (error) {
            toast.error( error.response?.data?.message || "OTP sending failed");
            throw error;
        }
    },

    // CHECK AUTHENTICATION
    checkAuthentication: async () => {
        set({ isCheckingAuth: true });

        try {
            const response = await axios.get(`${API_END_POINT}/check-auth`);

            if (response.data.success) {
                set({ user: response.data.user, isAuthenticated: true });
            }

        } catch (error) {
            // 401 is normal when user is not logged in
            set({ user: null, isAuthenticated: false });

            if (error.response?.status !== 401) {
                console.error("CHECK AUTH ERROR:", error.response?.data || error.message);
            }

        } finally {
            set({ isCheckingAuth: false });
        }
    },

    // LOGOUT
    logout: async () => {
        set({ loading: true });

        try {
            await axios.post(`${API_END_POINT}/logout`);
            set({ user: null, isAuthenticated: false });
            toast.success("Logout successful");

        } catch (error) {
            toast.error( error.response?.data?.message || "Logout failed");
            throw error;

        } finally {
            set({ loading: false });
        }
    },

    forgotPassword: async (email) => {
        try{
            set({loading:true});
            const response = await axios.post(`${API_END_POINT}/forgot-password`,{email})
            if(response.data.success){
                toast.success(response.data.message)
                set({loading:false})
            }
        }catch(error){
            toast.error(error.response.data.message)
            set({loading:false})
        } finally {
            set({ loading: false });
        }
        
    },
    resetPassword: async (token, newPassword) => {
        try{
            set({loading:true});
            const response = await axios.post(`${API_END_POINT}/reset-password/${token}`, {newPassword})
            if(response.data.success){
                toast.success(response.data.message)
                set({loading:false})
            }
        }catch(error){
            toast.error(error.response.data.message)
            set({loading:false})
        } finally {
            set({ loading: false });
        }
        
    },
    updateProfile: async (input) => {
        try{
            set({loading:true});
            const response = await axios.put(`${API_END_POINT}/profile/update`, input ,{
                headers:{
                    'Content-Type':'application/json'
                }
            })
            if(response.data.success){
                toast.success(response.data.message)
                set({loading:false, user:response.data.user, isAuthenticated:true})
            }
        }catch(error){
            toast.error(error.response.data.message)
            set({loading:false})
        } finally {
            set({ loading: false });
        }
        
    },

}));