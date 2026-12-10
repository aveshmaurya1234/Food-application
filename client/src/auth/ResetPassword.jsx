// import { Button } from '@/components/ui/button';
// import { Input } from '@/components/ui/input';
// import { Loader2, LockKeyholeIcon, Eye, EyeOff } from 'lucide-react'
// import { useState } from 'react'
// import { Link } from 'react-router-dom';

// const ResetPassword = () => {
//     const [newPassword, setNewPassword] = useState("")
//     const [confirmPassword, setConfirmPassword] = useState("");
//     const [errors, setError] = useState('')

//     const [showNewPassword, setShowNewPassword] = useState(false);
//     const [showConfirmPassword, setShowConfirmPassword] = useState(false);
//     const loading = false;

//     const handleResetPassword = async (e) =>{
//         e.preventDefault();

//         if (newPassword !== confirmPassword) {
//             setError("Passwords do not match!")
//             return;
//         }
//         const passRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#^()_+=])[A-Za-z\d@$!%*?&#^()_+=]{8,}$/;
//         let passans = passRegex.test(newPassword)
//         if(newPassword.trim() === ""){
//             setError('password is required')
//             return ;
//         }
//         if(!passans){
//             setError('incorrect password formate')
//             return ;
//         }

//         // Call your existing reset password API here
//     }


//     return (
//         <div className="flex min-h-screen items-center justify-center bg-[#edf0f6] px-4 py-8 dark:bg-slate-950">

//             <form onSubmit={handleResetPassword} className="flex w-full max-w-md flex-col gap-5 rounded-3xl border border-white bg-[#edf0f6] p-6 shadow-[10px_10px_25px_#cbd0da,-10px_-10px_25px_#ffffff] md:p-9 dark:border-slate-800 dark:bg-slate-900 dark:shadow-[8px_8px_20px_#080d18,-8px_-8px_20px_#202b40]" >

//                 {/* Heading */}
//                 <div className="mb-3 text-center">
//                     <div className="mx-auto mb-5 flex h-15 w-16 items-center justify-center rounded-2xl border border-white bg-[#edf0f6] text-violet-600 shadow-[5px_5px_12px_#cbd0da,-5px_-5px_12px_#ffffff] dark:border-slate-700 dark:bg-slate-900 dark:shadow-none"><LockKeyholeIcon size={30} /></div>
//                     <h1 className="mb-2 text-3xl font-extrabold tracking-tight text-slate-800 dark:text-white"> Reset <span className="text-violet-600">Password</span> </h1>
//                     <p className="text-sm text-slate-500 dark:text-slate-400"> Create a new password for your account.</p>
//                 </div>

//                 {/* New Password */}
//                 <div className="relative">
//                     <LockKeyholeIcon size={20} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-violet-500"/>

//                     <Input
//                         type={showNewPassword ? "text" : "password"}
//                         placeholder="Enter new password"
//                         name="newPassword"
//                         value={newPassword}
//                         onChange={(e) => setNewPassword(e.target.value)}
//                         required
//                         className="h-11 rounded-2xl border border-white bg-[#edf0f6] pl-12 pr-12 text-slate-800 shadow-[inset_4px_4px_8px_#cbd0da,inset_-4px_-4px_8px_#ffffff] focus-visible:ring-1 focus-visible:ring-violet-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:shadow-inner"
//                     />

//                     <button 
//                         type="button" onClick={() => setShowNewPassword(!showNewPassword)}
//                         className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-violet-600"
//                     >
//                         {showNewPassword ? <EyeOff size={20} /> : <Eye size={20} />}
//                     </button>

//                 </div>

//                 {/* Confirm Password */}
//                 <div className="relative">
//                     <LockKeyholeIcon size={20} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-violet-500"/>

//                     <Input
//                         type={showConfirmPassword ? "text" : "password"}
//                         placeholder="Confirm new password"
//                         name="confirmPassword"
//                         value={confirmPassword}
//                         onChange={(e) => setConfirmPassword(e.target.value)}
//                         required
//                         className="h-11 rounded-2xl border border-white bg-[#edf0f6] pl-12 pr-12 text-slate-800 shadow-[inset_4px_4px_8px_#cbd0da,inset_-4px_-4px_8px_#ffffff] focus-visible:ring-1 focus-visible:ring-violet-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:shadow-inner"
//                     />

//                     <button
//                         type="button" onClick={() => setShowConfirmPassword(!showConfirmPassword)}
//                         className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-violet-600"
//                     >
//                         {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
//                     </button>

//                 </div>

//                 {/* Error */}
//                 {errors && (
//                     <p className="mb-4 text-sm font-medium text-red-500"> {errors} </p>
//                 )}

//                 {/* Reset Button */}
//                 {loading ? (
//                     <Button disabled className="h-9 w-full rounded-xl bg-violet-600 text-white"> 
//                         <Loader2 className="mr-2 h-5 w-5 animate-spin" /> Please wait...
//                     </Button>
//                 ) : (
//                     <Button type="submit" className="h-9 w-full rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 font-bold text-white shadow-lg hover:from-violet-700 hover:to-indigo-700"> Reset Password</Button>
//                 )}

//                 {/* Back to Login */}
//                 <p className="text-center text-sm text-slate-600 dark:text-slate-400">Remember your password?{" "}
//                     <Link to="/login" className="font-bold text-violet-600 hover:underline dark:text-violet-400"> Back to Login </Link>
//                 </p>

//             </form>
//         </div>
//     );
// }

// export default ResetPassword


import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Loader2, LockKeyholeIcon, Eye, EyeOff } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';

const ResetPassword = () => {

    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const [errors, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const [showNewPassword, setShowNewPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const handleResetPassword = async (e) => {
        e.preventDefault();

        // Clear previous errors
        setError("");

        // Check empty password
        if (!newPassword.trim() || !confirmPassword.trim()) {
            setError("Both password fields are required.");
            return;
        }

        // Password validation
        const passRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#^()_+=])[A-Za-z\d@$!%*?&#^()_+=]{8,}$/;

        if (!passRegex.test(newPassword)) {
            setError("Password must contain 8 characters, uppercase, lowercase, number and special character.");
            return;
        }

        // Confirm password validation
        if (newPassword !== confirmPassword) {
            setError("Passwords do not match!");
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
                error.response?.data?.message ||
                "Something went wrong. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-[#edf0f6] px-4 py-8 dark:bg-slate-950">
            <form onSubmit={handleResetPassword} className="flex text-center w-full max-w-md flex-col gap-5 rounded-3xl border border-white bg-[#edf0f6] p-6 shadow-[10px_10px_25px_#cbd0da,-10px_-10px_25px_#ffffff] md:p-9 dark:border-slate-800 dark:bg-slate-900 dark:shadow-[8px_8px_20px_#080d18,-8px_-8px_20px_#202b40]">

                {/* Heading */}
                <div className="mb-3 text-center">
                    <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-white bg-[#edf0f6] text-violet-600 shadow-[5px_5px_12px_#cbd0da,-5px_-5px_12px_#ffffff] dark:border-slate-700 dark:bg-slate-900 dark:shadow-none"><LockKeyholeIcon size={30} /></div>
                    <h1 className="mb-2 text-3xl font-extrabold tracking-tight text-slate-800 dark:text-white"> Reset <span className="text-violet-600">Password</span> </h1>
                    <p className="text-sm text-slate-500 dark:text-slate-400"> Create a new password for your account.</p>
                </div>

                {/* New Password */}
                <div className="relative">

                    <LockKeyholeIcon size={20} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-violet-500"/>

                    <Input
                        type={showNewPassword ? "text" : "password"}
                        placeholder="Enter new password"
                        name="newPassword"
                        value={newPassword}
                        onChange={(e) => {
                            setNewPassword(e.target.value);
                            setError("");
                        }}
                        className="h-11 rounded-2xl border border-white bg-[#edf0f6] pl-12 pr-12 text-slate-800 shadow-[inset_4px_4px_8px_#cbd0da,inset_-4px_-4px_8px_#ffffff] focus-visible:ring-1 focus-visible:ring-violet-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:shadow-inner"
                    />

                    <button 
                        type="button" onClick={() => setShowNewPassword(!showNewPassword)}
                        aria-label={showNewPassword ? "Hide new password" : "Show new password"}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-violet-600"
                    >
                        {showNewPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                    </button>

                </div>

                {/* Confirm Password */}
                <div className="relative">
                    <LockKeyholeIcon size={20} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-violet-500"/>

                    <Input
                        type={showConfirmPassword ? "text" : "password"}
                        placeholder="Confirm new password"
                        name="confirmPassword"
                        value={confirmPassword}
                        onChange={(e) => {
                            setConfirmPassword(e.target.value);
                            setError("");
                        }}
                        className="h-11 rounded-2xl border border-white bg-[#edf0f6] pl-12 pr-12 text-slate-800 shadow-[inset_4px_4px_8px_#cbd0da,inset_-4px_-4px_8px_#ffffff] focus-visible:ring-1 focus-visible:ring-violet-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:shadow-inner"
                    />

                    <button 
                        type="button" onClick={() => setShowConfirmPassword(!showNewPassword)}
                        aria-label={showNewPassword ? "Hide new password" : "Show new password"}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-violet-600"
                    >
                        {showNewPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                    </button>

                </div>

                {/* Error */}
                {errors && <p className="text-sm font-medium text-red-500">{errors}</p>}

                {/* Reset Button */}
                <Button type="submit" disabled={loading} className="h-9 w-full rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 font-bold text-white shadow-lg hover:from-violet-700 hover:to-indigo-700">
                    {loading ? ( <> <Loader2 className="mr-2 h-5 w-5 animate-spin" />Please wait... </> ) : ( "Reset Password" )}
                </Button>

                {/* Back to Login */}
                <p className="text-center text-sm text-slate-600 dark:text-slate-400"> Remember your password?{" "}
                    <Link to="/login" className="font-bold text-violet-600 hover:underline dark:text-violet-400">Back to Login </Link>
                </p>

            </form>
        </div>
    );
};

export default ResetPassword;