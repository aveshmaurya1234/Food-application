import { useUserStore } from "@/store/userUserStore";
import { useLocation, useNavigate } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import { MailCheck, Loader2, RefreshCw, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const VerifyEmail = () => {
    const [otp, setOtp] = useState(["", "", "", "", "", ""]);
    const [resendLoading, setResendLoading] = useState(false);
    const [timer, setTimer] = useState(30);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const { loading, verifyEmail, resendOtp } = useUserStore();

    const navigate = useNavigate();
    const location = useLocation();
    const inputRef = useRef([]);

    // Get email from navigation state or localStorage
    const email = location.state?.email || localStorage.getItem("pendingEmail");

    // OTP countdown timer
    useEffect(() => {
        if (timer <= 0) return;

        const interval = setInterval(() => {
            setTimer((prev) => prev - 1);
        }, 1000);

        return () => clearInterval(interval);
    }, [timer]);

    // Handle OTP input
    const handleChange = (index, value) => {
        if (!/^[a-zA-Z0-9]*$/.test(value)) return;

        // Handle pasted OTP
        if (value.length > 1) {
            const digits = value.slice(0, 6).split("");
            const newOtp = [...otp];

            digits.forEach((digit, i) => {
                newOtp[i] = digit;
            });

            setOtp(newOtp);

            const nextIndex = Math.min(digits.length, 5);
            inputRef.current[nextIndex]?.focus();

            setError("");
            setSuccess("");
            return;
        }

        const newOtp = [...otp];
        newOtp[index] = value;

        setOtp(newOtp);
        setError("");
        setSuccess("");

        if (value && index < 5) {
            inputRef.current[index + 1]?.focus();
        }
    };

    // Handle backspace and arrow keys
    const handleKeyDown = (index, e) => {
        if ( e.key === "Backspace" && !otp[index] && index > 0) {
            inputRef.current[index - 1]?.focus();
        }

        if (e.key === "ArrowLeft" && index > 0) {
            inputRef.current[index - 1]?.focus();
        }

        if (e.key === "ArrowRight" && index < 5) {
            inputRef.current[index + 1]?.focus();
        }
    };

    // Verify OTP
    const submitHandler = async (e) => {
        e.preventDefault();
        setError("");
        setSuccess("");

        if (!email) {
            setError("Email not found. Please login or signup again.");
            return;
        }

        const verificationCode = otp.join("");
        if (verificationCode.length !== 6) {
            setError("Please enter the complete 6-digit OTP.");
            return;
        }

        try {
            const response = await verifyEmail(email, verificationCode);

            if (response?.success) {
                localStorage.removeItem("pendingEmail");
                setSuccess("Email verified successfully!");

                setTimeout(() => {
                    navigate("/");
                }, 1000);
            } else {
                setError(response?.message || "Invalid or expired OTP.");
            }
        } catch (err) {
            setError(
                err.response?.data?.message || "OTP verification failed. Please try again."
            );
        }
    };

    // Resend OTP
    const handleResendOtp = async () => {
        if (!email || timer > 0 || resendLoading) return;

        setError("");
        setSuccess("");
        setResendLoading(true);

        try {
            const response = await resendOtp(email);

            if (response?.success) {
                setOtp(["", "", "", "", "", ""]);
                setTimer(30);
                setSuccess("A new OTP has been sent to your email.");
                inputRef.current[0]?.focus();
            } else {
                setError(response?.message || "Unable to resend OTP.");
            }
        } catch (err) {
            setError(err.response?.data?.message || "Failed to resend OTP. Please try again.");
        } finally {
            setResendLoading(false);
        }
    };

    return (
        <div className="min-h-screen w-full flex items-center justify-center p-4 bg-[#edf0f6] dark:bg-slate-950">
            <div className="w-full max-w-md p-4 sm:px-8 flex flex-col gap-5 rounded-3xl bg-[#edf0f6] dark:bg-slate-900 border border-white/60 dark:border-slate-800 shadow-[8px_8px_20px_#c8cbd1,-8px_-8px_20px_#ffffff] dark:shadow-[8px_8px_20px_#080d18,-8px_-8px_20px_#172033]">

                {/* Back to Login */}
                <button
                    type="button" onClick={() => navigate("/login")}
                    className="flex items-center gap-2 w-fit text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-violet-600 dark:hover:text-violet-400 transition-colors"
                >
                    <ArrowLeft size={16} />Back to Login
                </button>

                {/* Heading */}
                <div className="text-center space-y-3">
                    <div className="mx-auto w-16 h-16 flex items-center justify-center rounded-2xl text-violet-600 dark:text-violet-400 shadow-[inset_4px_4px_8px_#c8cbd1,inset_-4px_-4px_8px_#ffffff] dark:shadow-[inset_4px_4px_8px_#080d18,inset_-4px_-4px_8px_#172033]">
                        <MailCheck className="w-8 h-8" />
                    </div>

                    <h1 className="font-extrabold text-2xl text-slate-800 dark:text-white">Verify Your Email</h1>
                    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">Enter the 6-digit verification code sent to your email address.</p>

                    {email && <p className="text-sm font-semibold text-violet-600 dark:text-violet-400 break-all">{email}</p>}

                </div>

                {/* Missing Email */}
                {!email ? (
                    <div className="text-center space-y-4">
                        <p className="text-sm text-red-500">Email not found. Please login or signup again.</p>

                        <Button
                            onClick={() => navigate("/login")}
                            className="w-full rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 text-white"
                        >
                            Go to Login
                        </Button>
                    </div>
                ) : (
                    <form onSubmit={submitHandler} className="space-y-6">

                        {/* OTP Inputs */}
                        <div className="flex justify-between gap-2">
                            {otp.map((digit, index) => (
                                <Input
                                    key={index}
                                    ref={(element) => {inputRef.current[index] = element}}
                                    type="text"
                                    inputMode="numeric"
                                    autoComplete="one-time-code"
                                    maxLength={6}
                                    value={digit}
                                    onChange={(e) => handleChange(index, e.target.value)}
                                    onKeyDown={(e) => handleKeyDown(index, e)}
                                    className="w-10 h-10 sm:w-12 sm:h-12 text-center text-xl font-bold rounded-xl border-none bg-[#edf0f6] dark:bg-slate-900 text-slate-800 dark:text-white shadow-[inset_4px_4px_8px_#c8cbd1,inset_-4px_-4px_8px_#ffffff] dark:shadow-[inset_4px_4px_8px_#080d18,inset_-4px_-4px_8px_#172033] focus-visible:ring-2 focus-visible:ring-violet-500"
                                />
                            ))}
                        </div>

                        {/* Error Message */}
                        {error && <p className="text-center text-sm font-medium text-red-500">{error}</p>}

                        {/* Success Message */}
                        {success && <p className="text-center text-sm font-medium text-green-600 dark:text-green-400">{success}</p>}

                        {/* Verify Button */}
                        <Button
                            type="submit" disabled={loading || otp.join("").length !== 6}
                            className="w-full h-9 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 text-white font-semibold shadow-lg shadow-violet-500/25 transition-all duration-300 disabled:opacity-60"
                        >
                            {loading ? (<> <Loader2 className="mr-2 h-4 w-4 animate-spin" />Verifying... </>) : ("Verify Email")}
                        </Button>

                        {/* Resend OTP */}
                        <div className="text-center space-y-3">

                            <p className="text-sm text-slate-600 dark:text-slate-400">Didn't receive the verification code?</p>

                            <Button
                                type="button" variant="ghost" onClick={handleResendOtp} 
                                disabled={timer > 0 || resendLoading}
                                className="mx-auto flex items-center gap-2 rounded-xl px-5 font-semibold text-violet-600 dark:text-violet-400 hover:bg-white/40 dark:hover:bg-slate-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                            >
                                {resendLoading ? (
                                    <>
                                        <Loader2 size={16} className="animate-spin" />Sending OTP...
                                    </>
                                ) : (
                                    <>
                                        <RefreshCw size={16} />Resend OTP
                                    </>
                                )}
                            </Button>

                            {timer > 0 && (
                                <p className="text-xs text-slate-500 dark:text-slate-400">
                                    You can resend OTP in{" "}
                                    <span className="font-bold text-violet-600 dark:text-violet-400 tabular-nums">
                                        00:{String(timer).padStart(2, "0")}
                                    </span>
                                </p>
                            )}

                        </div>
                    </form>
                )}
            </div>
        </div>
    );

};

export default VerifyEmail;