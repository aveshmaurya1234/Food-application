import React, { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useRestaurantStore } from '@/store/useRestaurant'
import { Loader2, UploadCloud, X } from 'lucide-react'
import { restaurantSchema } from '@/schema/restaurantSchema'
import RestaurantStatus from './RestaurantStatus'
import { CUISINES } from "@/constant/foodOptions";

const Restaurant = () => {
    const [formData, setFormData] = useState({
        restaurantName:"", 
        city:"", 
        country:"", 
        address:"", 
        deliveryTime:"", 
        cuisines:[], 
        image:undefined
    })

    const [imagePreview, setImagePreview] = useState("");
    const [error, setError] = useState("");
    const {loading, restaurant, updateRestaurant, createRestaurant, getRestaurant} = useRestaurantStore()

    // Handle input changes
    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev, [name]: value,
        }));
    }; 
    
    // Handle image upload
    const handleImageChange = (e) => {
        const file = e.target.files?.[0] || undefined;

        if (!file) return;
        if (!file.type.startsWith("image/")) {
            setError("Please select a valid image.");
            return;
        }

        setError("");
        setFormData((prev) => ({ ...prev, image: file, }));
        setImagePreview(URL.createObjectURL(file));
    };

    // Remove selected image
    const handleRemoveImage = () => {
        setFormData((prev) => ({ ...prev, image: undefined,}));
        setImagePreview("");
    };

    // Cleanup image preview URL
    useEffect(() => {
        return () => {
            if (imagePreview.startsWith("blob:")) {
                URL.revokeObjectURL(imagePreview);
            }
        };
    }, [imagePreview]);

    // Handle Submit form
    const handleSubmit = async (e) => {
        e.preventDefault();

        const result = restaurantSchema.safeParse(formData);

        if (!result.success) {
            setError(result.error.issues[0].message);
            return;
        }

        setError("");

        try{
            // form data tab use karate hai jab hum backend me file(image) recive katate hai 
            const formdata = new FormData();
            formdata.append("restaurantName", formData.restaurantName.trim());
            formdata.append("city", formData.city.trim());
            formdata.append("country", formData.country.trim());
            formdata.append("address", formData.address.trim());
            // jab hum form data bhejate hai to number nahi bhejate, isliye string 
            // me bhejate hai aut backend me number me convert kar lete hai.
            formdata.append("deliveryTime", String(Number(formData.deliveryTime)));
            formdata.append("cuisines", JSON.stringify(formData.cuisines));
            
            if(formData.image){
                formdata.append("image", formData.image)
            }

            if(restaurant){
                await updateRestaurant(formdata)
            }else{
                await createRestaurant(formdata)
            }
        }catch (error) {
            console.error("Failed to fetch restaurant:", error);
            setError(
                error.response?.data?.message || error.message ||
                "Something went wrong. Please try again."
            );
        }
    };

    // Fetch restaurant details
    useEffect(() => {
        const fetchRestaurant = async () => {
            try {
                await getRestaurant();
            } catch (error) {
                console.error("Failed to fetch restaurant:", error);
            }
        };

        fetchRestaurant();
    }, [getRestaurant]);

    // Set restaurant data in form
    useEffect(() => {
        if (!restaurant) return;

        setFormData({
            restaurantName: restaurant.restaurantName || "",
            city: restaurant.city || "",
            country: restaurant.country || "",
            address: restaurant.address || "",
            deliveryTime: restaurant.deliveryTime || 0,
            cuisines: restaurant.cuisines || [],
            image: undefined,
        });

        setImagePreview(restaurant.imageUrl || "");
    }, [restaurant]);

    return (
        <div className="max-w-5xl mx-auto my-10 px-4">
            <div className="bg-[#edf0f6] dark:bg-slate-900 rounded-3xl p-4 md:p-6 shadow-[8px_8px_20px_#cbd0da,-8px_-8px_20px_#ffffff] dark:shadow-[8px_8px_20px_#080d18,-8px_-8px_20px_#18243a]">

                {/* Heading */}
                <div className="mb-8">
                    <h1 className="text-2xl md:text-3xl font-extrabold text-slate-800 dark:text-white">{restaurant ? "Update Restaurant" : "Add Restaurant"}</h1>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">Enter your restaurant details to manage your restaurant profile.</p>
                </div>

                {/* Restaurant Status */}
                {restaurant ? (
                    <RestaurantStatus restaurant={restaurant} />
                ) : (
                    <p className="rounded-2xl bg-[#edf0f6] p-5 mb-5 text-slate-500 shadow-[inset_5px_5px_10px_#cbd0d9,inset_-5px_-5px_10px_#ffffff] dark:bg-slate-900 dark:text-slate-400 dark:shadow-none">
                        Restaurant details are not available. Load your restaurant data first.
                    </p>
                )}

                <form onSubmit={handleSubmit}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                        {/* Restaurant Name */}
                        <div className="space-y-2">
                            <Label className="text-slate-700 dark:text-slate-200 font-semibold">Restaurant Name</Label>
                            <Input
                                type="text"
                                name="restaurantName"
                                value={formData.restaurantName}
                                onChange={handleChange}
                                placeholder="Enter restaurant name"
                                className="h-11 rounded-xl border-0 bg-[#edf0f6] dark:bg-slate-900 text-slate-800 dark:text-white shadow-[inset_4px_4px_8px_#cbd0da,inset_-4px_-4px_8px_#ffffff] dark:shadow-[inset_4px_4px_8px_#080d18,inset_-4px_-4px_8px_#18243a] focus-visible:ring-2 focus-visible:ring-violet-500"
                            />
                        </div>

                        {/* City */}
                        <div className="space-y-2">
                            <Label className="text-slate-700 dark:text-slate-200 font-semibold">City</Label>
                            <Input
                                type="text"
                                name="city"
                                value={formData.city}
                                onChange={handleChange}
                                placeholder="Enter your city"
                                className="h-11 rounded-xl border-0 bg-[#edf0f6] dark:bg-slate-900 text-slate-800 dark:text-white shadow-[inset_4px_4px_8px_#cbd0da,inset_-4px_-4px_8px_#ffffff] dark:shadow-[inset_4px_4px_8px_#080d18,inset_-4px_-4px_8px_#18243a] focus-visible:ring-2 focus-visible:ring-violet-500"
                            />
                        </div>

                        {/* Country */}
                        <div className="space-y-2">
                            <Label className="text-slate-700 dark:text-slate-200 font-semibold">Country</Label>
                            <Input
                                type="text"
                                name="country"
                                value={formData.country}
                                onChange={handleChange}
                                placeholder="Enter your country"
                                className="h-11 rounded-xl border-0 bg-[#edf0f6] dark:bg-slate-900 text-slate-800 dark:text-white shadow-[inset_4px_4px_8px_#cbd0da,inset_-4px_-4px_8px_#ffffff] dark:shadow-[inset_4px_4px_8px_#080d18,inset_-4px_-4px_8px_#18243a] focus-visible:ring-2 focus-visible:ring-violet-500"
                            />
                        </div>

                        {/* Address */}
                        <div className="space-y-2 md:row-span-">
                            <Label className="text-slate-700 dark:text-slate-200 font-semibold">Restaurant Address</Label>
                            <Input
                                type="text"
                                name="address"
                                value={formData.address}
                                onChange={handleChange}
                                placeholder="Enter your complete address"
                                className="h-11 rounded-xl border-0 bg-[#edf0f6] dark:bg-slate-900 text-slate-800 dark:text-white shadow-[inset_4px_4px_8px_#cbd0da,inset_-4px_-4px_8px_#ffffff] dark:shadow-[inset_4px_4px_8px_#080d18,inset_-4px_-4px_8px_#18243a] focus-visible:ring-2 focus-visible:ring-violet-500"
                            />
                        </div>
                                          
                        {/* Restaurant Cuisines */}
                        <div className="space-y-2 md:col-span-2">
                            <Label className="font-semibold text-slate-700 dark:text-slate-300">Restaurant Cuisines</Label>

                            <select
                                multiple value={formData.cuisines}
                                onChange={(e) => {
                                    const selected = Array.from(e.target.selectedOptions, (option) => option.value);
                                    setFormData((prev) => ({
                                        ...prev, cuisines: selected,
                                    }));
                                }}
                                className="w-full max-h-28 p-3 rounded-xl outline-none bg-[#edf0f6] dark:bg-slate-900 text-slate-800 dark:text-white shadow-[inset_4px_4px_8px_#cbd0da,inset_-4px_-4px_8px_#ffffff] dark:shadow-[inset_4px_4px_8px_#080d18, inset_-4px_-4px_8px_#18243a]"
                            >
                                {CUISINES.map((cuisine) => (
                                    <option key={cuisine} value={cuisine} className="p-2">{cuisine}</option>
                                ))}
                            </select>

                            <p className="text-xs text-slate-500 dark:text-slate-400">
                                Multiple cuisines select karne ke liye Ctrl (Windows) ya Command (Mac)press karke options select karein, ( {formData.cuisines.length} cuisine(s) selected. )
                            </p>
                        </div>

                        {/* Delivery Time */}
                        <div className="space-y-2">
                            <Label className="font-semibold text-slate-700 dark:text-slate-200">Delivery Time (minutes)</Label>

                            <Input
                                type="number"
                                name="deliveryTime"
                                min="1"
                                max="300"
                                step="1"
                                value={formData.deliveryTime}
                                onChange={handleChange}
                                placeholder="Example: 30"
                                className="h-11 rounded-xl border-0 bg-[#edf0f6] dark:bg-slate-900 text-slate-800 dark:text-white shadow-[inset_4px_4px_8px_#cbd0da,inset_-4px_-4px_8px_#ffffff] dark:shadow-[inset_4px_4px_8px_#080d18,inset_-4px_-4px_8px_#18243a] focus-visible:ring-2 focus-visible:ring-violet-500"
                            />

                            <p className="text-xs text-slate-500 dark:text-slate-400"> Enter estimated delivery time in minutes.</p>
                        </div>

                        {/*  Restaurant Banner Upload */}
                        <div className="space-y-2 ">
                            <Label className="text-slate-700 dark:text-slate-200 font-semibold">Restaurant Banner</Label>
                                                                
                            <label className="flex items-center justify-center gap-2 p-3 border-2 border-dashed border-slate-300 dark:border-slate-700 dark:bg-slate-900 rounded-xl cursor-pointer hover:border-violet-500 transition shadow-[inset_4px_4px_8px_#cbd0da,inset_-4px_-4px_8px_#ffffff] dark:shadow-[inset_4px_4px_8px_#080d18,inset_-4px_-4px_8px_#18243a]">
                                <UploadCloud className="w-5 h-5 text-violet-600" />
                                <span className="text-sm text-slate-600 dark:text-white ">Choose restaurant image</span>

                                <input
                                    type="file"
                                    accept="image/*"
                                    name="image"
                                    className="hidden"
                                    onChange={handleImageChange}
                                />
                            </label>
                        </div>
                    </div>


                    {/* Error Message */}
                    {error && <p className="my-2 text-sm font-medium text-red-500"> {error} </p>}

                    <div className='flex flex-col md:flex-row justify-between mt-10'>
                        {/* Submit Button */}
                        <div>
                            <Button
                                type="submit" disabled={loading}
                                className="h-10 px-8 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 text-white font-semibold shadow-[5px_5px_12px_#c5c9d2,-5px_-5px_12px_#ffffff] dark:shadow-[5px_5px_12px_#080d18,-5px_-5px_12px_#18243a] transition-all"
                            >
                                {loading ? (
                                    <>
                                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />Please Wait...
                                    </>
                                ) : (
                                    restaurant ? "Update Restaurant" : "Add Restaurant"
                                )}
                            </Button>
                        </div>

                        {/* Image Preview */}
                        {imagePreview && (
                            <div className="relative w-fit">
                                <img src={imagePreview} alt="Restaurant preview" className="w-full md:w-100 h-40 object-cover rounded-xl shadow-md"/>

                                <button type="button" onClick={handleRemoveImage} className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1">
                                    <X size={16} />
                                </button>
                            </div>
                        )}

                    </div>

                </form>
            </div>
        </div>
    );
}

export default Restaurant