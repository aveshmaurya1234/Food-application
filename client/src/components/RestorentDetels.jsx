import { MapPin, Timer, UtensilsCrossed, Power, Clock, ArrowLeft } from 'lucide-react'
import { useRestaurantStore } from '@/store/useRestaurant'
import { useNavigate, useParams } from 'react-router-dom'
import React, { useEffect, useMemo, useState } from "react";
import RestaurantMenuCategories from "./RestaurantMenuCategories";
import AvailableMenu from './AvailableMenu';

const RestorentDetels = () => {

    const { id } = useParams();
    const navigate = useNavigate();

    const {getSingleRestaurant, singleRestaurant,} = useRestaurantStore();
    const [selectedCategory, setSelectedCategory] = useState("");

    useEffect(() => {
        if (id) {
            getSingleRestaurant(id);
        }
    }, [id, getSingleRestaurant]);

    useEffect(() => {
        setSelectedCategory("");
    }, [id]);

    const restaurantCategories = useMemo(() => {
        const categories = (singleRestaurant?.menus || [])
            .map((menu) => menu.category?.trim())
            .filter(Boolean);

        return [...new Set(categories)].sort((a, b) =>
            a.localeCompare(b)
        );
    }, [singleRestaurant?.menus]);

    // Restaurant Availability
    // Make sure your backend sends isOpen as a boolean.
    const isOpen = singleRestaurant?.isOpen === true;

    // All hooks are above this condition.
    if (!singleRestaurant || singleRestaurant._id !== id) {
        return (
            <div className="min-h-[60vh] flex items-center justify-center bg-[#edf0f6] dark:bg-slate-950">
                <div className="rounded-2xl bg-[#edf0f6] dark:bg-slate-900 px-8 py-6 shadow-[5px_5px_12px_#c8ccd3,-5px_-5px_12px_#ffffff] dark:shadow-[5px_5px_12px_#080d18,-5px_-5px_12px_#172338]">
                    <p className="animate-pulse text-lg font-semibold text-violet-600">Loading restaurant...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="max-w-6xl mx-auto py-10 md:px-8">
            <div className="w-full">

                {/* Back to Search */}
                <button
                    type="button" onClick={() => navigate(-1)}
                    className="mb-5 flex w-fit items-center gap-2 text-sm font-medium text-slate-600 transition-colors hover:text-violet-600 dark:text-slate-400 dark:hover:text-violet-400"
                >
                    <ArrowLeft size={16} />Back to Search
                </button>

                {/* Restaurant Banner */}
                <div className="relative p-4 rounded-2xl bg-[#edf0f6] dark:bg-slate-900 border border-white dark:border-slate-800 shadow-[5px_5px_12px_#c8ccd3,-5px_-5px_12px_#ffffff] dark:shadow-[5px_5px_12px_#080d18,-5px_-5px_12px_#172338] transition-all duration-300 hover:shadow-lg">

                    <div className="relative p-3 border-none rounded-xl shadow-[inset_4px_4px_8px_#cbd0d9,inset_-4px_-4px_8px_#cbd0d9] dark:shadow-[inset_4px_4px_8px_#080d17,inset_-4px_-4px_8px_#182337] focus-visible:ring-2 focus-visible:ring-violet-500">
                        <div className="relative w-full h-48 sm:h-64 md:h-80 overflow-hidden rounded-xl">
                            {singleRestaurant?.imageUrl ? (
                                <img
                                    src={singleRestaurant.imageUrl}
                                    alt={singleRestaurant?.restaurantName || "Restaurant banner"}
                                    className="w-full h-full object-cover "
                                />
                            ) : (
                                <div className="w-full h-full flex items-center justify-center bg-slate-200 dark:bg-slate-800 text-slate-500">
                                    Loading restaurant image...
                                </div>
                            )}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

                            <h1 className="absolute bottom-3 left-5 right-5 text-white text-2xl md:text-3xl font-bold">
                                {singleRestaurant?.restaurantName || "Loading..."}
                            </h1>
                        </div>
                    </div>
                </div>

                {/* Restaurant Information */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mt-7">

                    {/* Cuisines, Delivery Time & Address */}
                    <div className="lg:col-span-2 p-5 sm:px-6 rounded-3xl bg-[#edf0f6] dark:bg-slate-900 border border-white dark:border-slate-800 shadow-[5px_5px_12px_#c8ccd3,-5px_-5px_12px_#ffffff] dark:shadow-[5px_5px_12px_#080d18,-5px_-5px_12px_#172338]">

                        <h2 className="text-xl font-bold text-slate-800 dark:text-white mb-5">Restaurant Information</h2>

                        {/* Cuisines */}
                        <div className="mb-6">
                            <div className="flex items-center gap-2 mb-3">
                                <UtensilsCrossed className="w-5 h-5 text-violet-600" />
                                <h3 className="font-semibold text-slate-700 dark:text-slate-200">Available Cuisines</h3>
                            </div>

                            <div className="flex flex-wrap gap-3">
                                {singleRestaurant?.cuisines?.length > 0 ? (
                                    singleRestaurant.cuisines.map((cuisine, index) => (
                                        <span key={`${cuisine}-${index}`} className="px-4 py-2 rounded-xl text-sm font-medium text-violet-700 dark:text-violet-300 bg-[#edf0f6] dark:bg-slate-900 shadow-[3px_3px_7px_#cbd0da,-3px_-3px_7px_#ffffff] dark:shadow-[3px_3px_7px_#080d18,-3px_-3px_7px_#1c2638]">{cuisine}</span>
                                    ))
                                ) : (
                                    <p className="text-sm text-slate-500 dark:text-slate-400">No cuisines available</p>
                                )}
                            </div>
                        </div>

                        <div className="h-px bg-slate-300/70 dark:bg-slate-700 my-5" />

                        <div className='flex gap-20'>                  
                            {/* Delivery Time */}
                            <div className="flex items-center gap-3">
                                <div className="w-11 h-11 flex items-center justify-center rounded-xl text-violet-600 bg-[#edf0f6] dark:bg-slate-900 shadow-[inset_3px_3px_6px_#cbd0da,inset_-3px_-3px_6px_#ffffff] dark:shadow-[inset_3px_3px_6px_#080d18,inset_-3px_-3px_6px_#1c2638]">
                                    <Timer size={21} />
                                </div>

                                <div>
                                    <p className="text-sm text-slate-500 dark:text-slate-400">Delivery Time</p>
                                    <p className="font-bold text-slate-800 dark:text-white">
                                        {singleRestaurant?.deliveryTime ? `${singleRestaurant.deliveryTime} minutes` : "Not available"}
                                    </p>
                                </div>
                            </div>

                            {/* Address */}
                            <div className="flex items-center gap-3">
                                <div className="w-11 h-11 shrink-0 flex items-center justify-center rounded-xl text-violet-600 bg-[#edf0f6] dark:bg-slate-900 shadow-[inset_3px_3px_6px_#cbd0da,inset_-3px_-3px_6px_#ffffff] dark:shadow-[inset_3px_3px_6px_#080d18,inset_-3px_-3px_6px_#1c2638]">
                                    <MapPin size={21} />
                                </div>

                                <div>
                                    <p className="text-sm text-slate-500 dark:text-slate-400">Restaurant Address</p>
                                    <p className="font-semibold text-slate-800 dark:text-white">
                                        {singleRestaurant?.address || "Address not available"}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Restaurant Status */}
                    <div className="p-5 sm:p-6 rounded-3xl bg-[#edf0f6] dark:bg-slate-900 border border-white dark:border-slate-800 shadow-[5px_5px_12px_#c8ccd3,-5px_-5px_12px_#ffffff] dark:shadow-[5px_5px_12px_#080d18,-5px_-5px_12px_#172338] flex flex-col justify-center">

                        <h2 className="text-lg font-bold text-slate-800 dark:text-white mb-5">Restaurant Availability</h2>

                        <div className="flex items-center gap-4">

                            {/* Status Icon */}
                            <div
                                className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl
                                ${
                                    isOpen
                                    ? "bg-emerald-100 text-emerald-600 dark:bg-emerald-950 dark:text-emerald-400"
                                    : "bg-red-100 text-red-600 dark:bg-red-950 dark:text-red-400"
                                }
                                shadow-[inset_3px_3px_7px_#cbd0da,inset_-3px_-3px_7px_#ffffff] dark:shadow-none`}
                            >
                                <Power size={25} />
                            </div>

                            <div>
                                <div className="flex items-center gap-2">
                                    <span className={`h-2.5 w-2.5 rounded-full ${isOpen ? "bg-emerald-500" : "bg-red-500"}`}/>

                                    <p
                                        className={`text-sm font-bold ${
                                            isOpen ? "text-emerald-600 dark:text-emerald-400" : "text-red-600 dark:text-red-400"
                                        }`}
                                    >
                                        {isOpen ? "Currently Open" : "Currently Closed"}
                                    </p>
                                </div>

                                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                                    {isOpen ? "You can order from this restaurant." : "This restaurant is not accepting orders."}
                                </p>
                            </div>
                        </div>

                        <div className="mt-6 p-3 rounded-xl bg-[#edf0f6] dark:bg-slate-900 shadow-[inset_3px_3px_6px_#cbd0da,inset_-3px_-3px_6px_#ffffff] dark:shadow-[inset_3px_3px_6px_#080d18,inset_-3px_-3px_6px_#1c2638]">
                            <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
                                <Clock size={16} /><p className="text-xs">Restaurant order availability</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Available Menu */}
                <div className="mt-10">
                    <RestaurantMenuCategories
                        categories={restaurantCategories}
                        selectedCategory={selectedCategory}
                        onSelect={setSelectedCategory}
                    />

                    <AvailableMenu
                        menus={singleRestaurant?.menus || []}
                        isOpen={isOpen}
                        selectedCategory={selectedCategory}
                    />
                </div>

            </div>
        </div>
    );
};

export default RestorentDetels;