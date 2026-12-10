import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Loader2, Mail } from 'lucide-react'
import React, { useState } from 'react'
import { Link } from 'react-router-dom';

const ForgetPassword = () => {
    const [email, setEmail] = useState("")
    const [loading, setLoading] = useState(false);
    const [errors, setError] = useState("");

    const handleForgotPassword = async (e) => {
        e.preventDefault();

        // Clear previous errors
        setError("");

        // Email validation
        const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

        if (!email.trim()) {
            setError("email fields is required.");
            return;
        }

        if (!emailRegex.test(email)) {
            setError("Please enter a valid email.");
            return;
        }

        try {
            setLoading(true);

            // Call your reset password API here
            // Example:
            // await axios.post('/api/v1/user/reset-password', {
            //     newPassword,
            //     confirmPassword
            // });

        } catch (error) {
            setError(
                error.response?.data?.message || "Something went wrong. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-[#edf0f6] px-4 py-8 dark:bg-slate-950">
            <form onSubmit={handleForgotPassword} className="flex text-center w-full max-w-md flex-col gap-5 rounded-3xl border border-white bg-[#edf0f6] p-6 shadow-[10px_10px_25px_#cbd0da,-10px_-10px_25px_#ffffff] md:p-9 dark:border-slate-800 dark:bg-slate-900 dark:shadow-[8px_8px_20px_#080d18,-8px_-8px_20px_#202b40]">

                {/* Heading */}
                <div className="mb-3 text-center">
                    <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-white bg-[#edf0f6] text-violet-600 shadow-[5px_5px_12px_#cbd0da,-5px_-5px_12px_#ffffff] dark:border-slate-700 dark:bg-slate-900 dark:text-violet-400 dark:shadow-none"><Mail size={30} /></div>
                    <h1 className="mb-2 text-3xl font-extrabold tracking-tight text-slate-800 dark:text-white">Forgot <span className="text-violet-600">Password?</span></h1>
                    <p className="text-sm leading-relaxed text-slate-500 dark:text-slate-400">Enter your email address and we'll send you a link to reset your password. </p>
                </div>

                {/* Email Input */}
                <div className="relative w-full">
                    <Mail size={20} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-violet-500"/>

                    <Input
                        type="email"
                        placeholder="Enter your email"
                        name="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="h-11 rounded-2xl border border-white bg-[#edf0f6] pl-12 text-slate-800 shadow-[inset_4px_4px_8px_#cbd0da,inset_-4px_-4px_8px_#ffffff] focus-visible:ring-1 focus-visible:ring-violet-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:shadow-inner"
                    />
                </div>

                {/* Error */}
                {errors && <p className="text-sm font-medium text-red-500">{errors}</p>}

                {/* Submit Button */}
                {loading ? (
                    <Button disabled className="h-9 w-full rounded-xl bg-violet-600 text-white" >
                        <Loader2 className="mr-2 h-5 w-5 animate-spin" /> Please wait...
                    </Button>
                ) : (
                    <Button type="submit" className="h-9 w-full rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 text-base font-bold text-white shadow-[0_5px_15px_rgba(124,58,237,0.3)] transition-all hover:scale-[1.02] hover:from-violet-700 hover:to-indigo-700">Send Reset Link</Button>
                )}

                {/* Back to Login */}
                <div className="mt-2 text-center text-sm text-slate-600 dark:text-slate-400">Remember your password?{" "}
                    <Link to="/login" className="font-bold text-violet-600 hover:underline dark:text-violet-400"> Back to Login</Link>
                </div>

            </form>
        </div>
    );
}

export default ForgetPassword
