import React, { useRef, useState } from 'react'
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar'
import { Loader2, LocateIcon, Mail, MapPin, MapPinnedIcon, Phone, Plus } from 'lucide-react'
import { Input } from './ui/input'
import { Label } from './ui/label'
import { Button } from './ui/button'
import { useUserStore } from '@/store/userUserStore'


const Profile = () => {
    const {loading:isloading, user, updateProfile } = useUserStore()
    const imageRef = useRef()
    const [profileData, setProfileData] = useState({
        fullname:user?.fullname || "", 
        email:user?.email || "", 
        address:user?.address || "", 
        city:user?.city || "", 
        country:user?.country || "", 
        profilePicture:user?.profilePicture || "",
    })
    const [selectProfilePicture , setSelectProfilePicture] = useState(profileData?.profilePicture || "")

    const fileChangeHandler = (e) =>{
        const file = e.target.files?.[0]
        if(file){
            const reader = new FileReader()
            reader.onloadend = () => {
                const result = reader.result
                setSelectProfilePicture(result)
                setProfileData((prevData) => ({
                    ...prevData, profilePicture:result
                }))
            }
            reader.readAsDataURL(file)
        }
    }

    const changeHandler = (e) =>{
        const {name, value} = e.target
        setProfileData({...profileData, [name]:value})
    }

    const updateProfileHandler = async (e) => {
        e.preventDefault()
        // update profile inplementation
        await updateProfile(profileData)
    }

    return (
        <div className="bg-[#edf0f6] dark:bg-slate-950  px-4 py-7">
            <form onSubmit={updateProfileHandler} className="max-w-5xl mx-auto">

                {/* Profile Header */}
                <div className="flex flex-col sm:flex-row items-center justify-between gap-6 p-6 rounded-3xl bg-[#edf0f6] dark:bg-slate-900 shadow-[8px_8px_16px_#cbd0d9,-8px_-8px_16px_#ffffff] dark:shadow-[8px_8px_16px_#080d17,-8px_-8px_16px_#182337]">
                    <div className="flex flex-col sm:flex-row items-center gap-5 w-full">

                        {/* Profile Picture */}
                        <Avatar className="relative w-24 h-24 md:w-28 md:h-28 border-4 border-[#edf0f6] dark:border-slate-800 shadow-lg">
                            <AvatarImage src={selectProfilePicture} className="object-cover"/>
                            <AvatarFallback className="bg-violet-100 dark:bg-slate-800 text-violet-600 text-xl font-bold">
                                {profileData.fullname?.charAt(0)?.toUpperCase() || "U"}
                            </AvatarFallback>

                            <input
                                ref={imageRef}
                                type="file"
                                className="hidden"
                                accept="image/*"
                                onChange={fileChangeHandler}
                            />

                            <div
                                onClick={() => imageRef.current?.click()}
                                className="absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 hover:opacity-100 transition-all duration-300 rounded-full cursor-pointer"
                            >
                                <Plus className="text-white w-8 h-8" />
                            </div>
                        </Avatar>

                        {/* Full Name */}
                        <div className="w-full">
                            <Label className="text-sm text-slate-500 dark:text-slate-400">Full Name</Label>

                            <Input
                                type="text"
                                name="fullname"
                                value={profileData.fullname}
                                onChange={changeHandler}
                                placeholder="Enter your full name"
                                className="mt-2 h-12 text-lg md:text-2xl font-bold bg-[#edf0f6] dark:bg-slate-900 border-none rounded-xl shadow-[inset_4px_4px_8px_#cbd0d9,inset_-4px_-4px_8px_#ffffff] dark:shadow-[inset_4px_4px_8px_#080d17,inset_-4px_-4px_8px_#182337] focus-visible:ring-2 focus-visible:ring-violet-500"
                            />
                        </div>
                    </div>
                </div>

                {/* Profile Details */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 my-7">

                    {/* Email */}
                    <div className="flex items-center gap-4 p-4 rounded-2xl bg-[#edf0f6] dark:bg-slate-900 shadow-[5px_5px_10px_#c8cbd1,-5px_-5px_10px_#ffffff] dark:shadow-[5px_5px_10px_#080d18,-5px_-5px_10px_#172235]">
                        <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-violet-100 dark:bg-slate-800">
                            <Mail className="text-violet-600 w-5 h-5" />
                        </div>
                        <div className="w-full min-w-0">
                            <Label className="text-slate-500 dark:text-slate-400"> Email</Label>
                            <input
                                type="email"
                                disabled
                                name="email"
                                value={profileData.email}
                                className="w-full mt-1 bg-transparent text-slate-500 dark:text-slate-400 outline-none cursor-not-allowed"
                            />
                        </div>
                    </div>

                    {/* Address */}
                    <div className="flex items-center gap-4 p-4 rounded-2xl bg-[#edf0f6] dark:bg-slate-900 shadow-[5px_5px_10px_#c8cbd1,-5px_-5px_10px_#ffffff] dark:shadow-[5px_5px_10px_#080d18,-5px_-5px_10px_#172235]">
                        <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-violet-100 dark:bg-slate-800">
                            <LocateIcon className="text-violet-600 w-5 h-5" />
                        </div>
                        <div className="w-full min-w-0">
                            <Label className="text-slate-500 dark:text-slate-400">Address</Label>
                            <input
                                type="text"
                                name="address"
                                value={profileData.address}
                                onChange={changeHandler}
                                placeholder="Enter your address"
                                className="w-full mt-1 bg-transparent text-slate-800 dark:text-slate-200 outline-none"
                            />
                        </div>
                    </div>

                    {/* City */}
                    <div className="flex items-center gap-4 p-4 rounded-2xl bg-[#edf0f6] dark:bg-slate-900 shadow-[5px_5px_10px_#c8cbd1,-5px_-5px_10px_#ffffff] dark:shadow-[5px_5px_10px_#080d18,-5px_-5px_10px_#172235]">
                        <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-violet-100 dark:bg-slate-800">
                            <MapPin className="text-violet-600 w-5 h-5" />
                        </div>
                        <div className="w-full min-w-0">
                            <Label className="text-slate-500 dark:text-slate-400">City </Label>
                            <input
                                type="text"
                                name="city"
                                value={profileData.city}
                                onChange={changeHandler}
                                placeholder="Enter your city"
                                className="w-full mt-1 bg-transparent text-slate-800 dark:text-slate-200 outline-none"
                            />
                        </div>
                    </div>

                    {/* Country */}
                    <div className="flex items-center gap-4 p-4 rounded-2xl bg-[#edf0f6] dark:bg-slate-900 shadow-[5px_5px_10px_#c8cbd1,-5px_-5px_10px_#ffffff] dark:shadow-[5px_5px_10px_#080d18,-5px_-5px_10px_#172235]">
                        <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-violet-100 dark:bg-slate-800">
                            <MapPinnedIcon className="text-violet-600 w-5 h-5" />
                        </div>
                        <div className="w-full min-w-0">
                            <Label className="text-slate-500 dark:text-slate-400">Country</Label>
                            <input
                                type="text"
                                name="country"
                                value={profileData.country}
                                onChange={changeHandler}
                                placeholder="Enter your country"
                                className="w-full mt-1 bg-transparent text-slate-800 dark:text-slate-200 outline-none"
                            />
                        </div>
                    </div>
                </div>

                {/* Update Button */}
                <div className="flex justify-center ">
                    <Button
                        type="submit" disabled={isloading}
                        className="w-full sm:w-44 h-9 rounded-xl text-base font-semibold text-white bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 shadow-lg shadow-violet-500/25 transition-all duration-300 cursor-pointer disabled:opacity-60"
                    >
                    {isloading ? (
                        <>
                        <Loader2 className="mr-2 w-5 h-5 animate-spin" />Please wait...
                        </>
                    ) : (
                        "Update Profile"
                    )}
                    </Button>
                </div>
            </form>
        </div>
    );

}

export default Profile
