import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator";
import { useUserStore } from "@/store/userUserStore";
import { Loader2, LockKeyhole, Mail, Eye, EyeOff } from "lucide-react"
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";


const Login = () => {
    const [input, setInput] = useState({
        email: "", password: ""
    });
    const [showPassword, setShowPassword] = useState(false);
    const [errors, setError] = useState("")
    const {loading, login} = useUserStore()
    const navigate = useNavigate()

    const changeEventHandler = (e) => {
        const { name, value } = e.target;
        setInput((prev) => ({...prev, [name]: value}));
        setError("");
    };
    
    const loginSubmitHand = async (e) => {
        e.preventDefault();
        setError("");

        const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        const passRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#^()_+=])[A-Za-z\d@$!%*?&#^()_+=]{8,}$/;

        if (!input.email.trim() || !input.password.trim()) {
            setError("All fields are required.");
            return;
        }

        if (!emailRegex.test(input.email.trim())) {
            setError("Please enter a valid email");
            return;
        }

        if (!passRegex.test(input.password)) {
            setError("Password must contain 8 characters, uppercase, lowercase, number and special character.");
            return;
        }

        try {
            const response = await login({...input, email: input.email.trim().toLowerCase()});

            if (response?.success) {
                setInput({email: "", password: ""
                });

                navigate("/");
            }

        } catch (error) {

            const data = error.response?.data;

            // Pending email verification
            if (data?.pendingVerification) {

                localStorage.setItem("pendingEmail",data.email);

                navigate("/verify-email", {
                    state: {
                        email: data.email
                    }
                });

                return;
            }

            setError(data?.message || "Login failed. Please try again.");
        }
    };


    return (
        <div className="flex min-h-screen items-center justify-center bg-[#edf0f6] px-4 dark:bg-slate-950">
            <form onSubmit={loginSubmitHand} className="md:p-9 md:pt-0 p-6 w-full max-w-md rounded-3xl border border-white bg-[#edf0f6] text-center shadow-[10px_10px_25px_#cbd0da,-10px_-10px_25px_#ffffff] dark:border-slate-800 dark:bg-slate-900 dark:shadow-[8px_8px_20px_#080d18,-8px_-8px_20px_#202b40]">

                {/* Logo */}
                <Link to="/" className="flex justify-center py-3 ">
                    <img
                        src="../../../FoodMitra_ Your Food, Your Friend.png"
                        alt="FoodMitra Logo"
                        className="w-48 object-contain md:w-84"
                    />
                </Link>

                {/* Email */}
                <div className="relative mb-5">
                    <Mail size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-violet-500 pointer-events-none" />

                    <Input
                        type="email"
                        placeholder="Enter your email"
                        name="email"
                        value={input.email}
                        onChange={changeEventHandler}
                        className="h-11 rounded-2xl border border-white bg-[#edf0f6] pl-12 text-slate-800 shadow-[inset_4px_4px_8px_#cbd0da,inset_-4px_-4px_8px_#ffffff] focus-visible:ring-1 focus-visible:ring-violet-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:shadow-inner"
                    />
                </div>

                {/* Password */}
                <div className="relative mb-4">
                    <LockKeyhole size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-violet-500 pointer-events-none"/>

                    <Input
                        type={showPassword ? "text" : "password"}
                        placeholder="Enter your password"
                        name="password"
                        value={input.password}
                        onChange={changeEventHandler}
                        className="h-11 rounded-2xl border border-white bg-[#edf0f6] pl-12 pr-12 text-slate-800 shadow-[inset_4px_4px_8px_#cbd0da,inset_-4px_-4px_8px_#ffffff] focus-visible:ring-1 focus-visible:ring-violet-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:shadow-inner"
                    />

                    {/* Show / Hide Password */}
                    <button
                        type="button" onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-violet-600 dark:text-slate-400 dark:hover:text-violet-400"
                    >
                        {showPassword ? ( <EyeOff size={20} /> ) : (<Eye size={20} />)}
                    </button>

                </div>

                {/* Forgot Password */}
                <div className="mb-4 flex justify-end">
                    <Link to="/forgot-password"  className="text-sm font-medium text-violet-600 hover:underline dark:text-violet-400" >Forgot Password?</Link>
                </div>

                {/* Error */}
                {errors && <p className="mb-4 text-sm font-medium text-red-500"> {errors} </p>}

                {/* Login Button */}
                {loading ? (
                    <Button disabled className="h-9 w-full rounded-xl bg-violet-600 text-white" >
                    <Loader2 className="mr-2 w-5 animate-spin"/> Please wait... </Button>
                ) : (
                    <Button type="submit" className="h-9 w-full rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 text-base font-bold text-white shadow-[0_5px_15px_rgba(124,58,237,0.3)] transition-all hover:scale-[1.02] hover:from-violet-700 hover:to-indigo-700" > Login </Button>
                )}

                {/* Divider */}
                <div className="my-4 flex items-center gap-3">
                    <Separator className="flex-1 bg-slate-300 dark:bg-slate-700" />
                    <span className="text-xs font-medium text-slate-400">OR</span>
                    <Separator className="flex-1 bg-slate-300 dark:bg-slate-700" />
                </div>

                {/* Google Login */}
                <Button type="button" variant="outline"
                    onClick={() => window.location.href ="http://localhost:8000/api/v1/user/google"}
                    className="h-9 w-full rounded-xl border border-white bg-[#edf0f6] font-semibold text-slate-700 shadow-[5px_5px_10px_#cbd0da,-5px_-5px_10px_#ffffff] transition-all hover:bg-white hover:text-violet-600 dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:shadow-[4px_4px_10px_#080d18,-4px_-4px_10px_#202b40] dark:hover:bg-slate-800"
                >
                    <svg xmlns="http://www.w3.org/2000/svg"  viewBox="0 0 48 48" className="mr-3 h-5 w-5" >
                        <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
                        <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.69 7.18l7.19 5.58c4.2-3.87 7.54-9.58 7.54-17.23z" />
                        <path fill="#FBBC05" d="M10.53 28.59a14.4 14.4 0 0 1 0-9.18l-7.98-6.19a23.9 23.9 0 0 0 0 21.56l7.98-6.19z" />
                        <path fill="#34A853" d="M24 48c6.47 0 11.9-2.13 15.87-5.78l-7.19-5.58c-2 1.35-4.55 2.16-8.68 2.16-6.26 0-11.57-4.22-13.46-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
                    </svg>
                    Continue with Google
                </Button>

                {/* Signup */}
                <p className="mt-7 text-sm text-slate-600 dark:text-slate-400"> Don't have an account?{" "}
                    <Link to="/signup" className="font-bold text-violet-600 hover:underline dark:text-violet-400" >Sign Up </Link>
                </p>

            </form>
        </div>
    );
}

export default Login