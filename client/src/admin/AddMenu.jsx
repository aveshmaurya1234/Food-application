import React, { useEffect, useState } from 'react'
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Loader2, Plus, Pencil, Trash2, ImagePlus } from 'lucide-react'
import EditMenu from './EditMenu'
import { useMenuStore } from '@/store/useMenuStore'
import { useRestaurantStore } from '@/store/useRestaurant'
import { menuSchema } from '@/schema/menuSchema'

// Use exactly the same category values as your backend MENU_CATEGORIES.
// Adjust this import path if your frontend constants are stored elsewhere.
import { MENU_CATEGORIES } from "@/constant/foodOptions";


const AddMenu = () => {
    const initialFormData = {
        title: "",
        description: "",
        price: "",
        category: "",
        image: undefined,
        isAvailable: true
    };

    const [formData, setFormData] = useState(initialFormData);
    const [selectedMenu, setSelectedMenu] = useState(null);
    const [open, setOpen] = useState(false);
    const [editopen, setEditopen] = useState(false);
    const [error, setError] = useState("");
    const [imagePreview, setImagePreview] = useState("");

    const { restaurant } = useRestaurantStore();
    const {
        loading,
        createMenu,
        deleteMenu,
        toggleMenuAvailability,
        availabilityLoadingId,
    } = useMenuStore();

    // Handle text, number and select inputs
    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev, [name]: value
        }));
    };

    // Handle image
    const handleImageChange = (e) => {
        const file = e.target.files?.[0];

        if (!file) return;

        if (!file.type.startsWith("image/")) {
            setError("Please select a valid image file.");
            e.target.value = "";
            return;
        }

        setError("");
        setFormData((prev) => ({
            ...prev, image: file
        }));

        setImagePreview(URL.createObjectURL(file));
    };

    // Submit menu
    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        const result = menuSchema.safeParse({
            title: formData.title,
            description: formData.description,
            price: formData.price,
            category: formData.category,
            image: formData.image
        });

        if (!result.success) {
            setError(result.error.issues[0].message);
            return;
        }

        // Image is required while creating a menu
        if (!formData.image) {
            setError("Please select a menu image.");
            return;
        }

        try {
            const formdata = new FormData();

            formdata.append("title", formData.title.trim());
            formdata.append("description", formData.description.trim());
            formdata.append("price", formData.price);
            formdata.append("category", formData.category);
            formdata.append("image", formData.image);

            const success = await createMenu(formdata);

            // Reset form only after successful API response
            if (success) {
                setFormData(initialFormData);
                setImagePreview("");
                setError("");
                setOpen(false);
            }

        } catch (error) {
            console.error("Create menu error:", error);
            setError(error.response?.data?.message || error.message || "Failed to create menu.");
        }
    };

    // Delete menu
    const handleDelete = async (id) => {
        if (window.confirm("Are you sure you want to delete this menu?")) {
            await deleteMenu(id);
        }
    };

    // Close dialog and reset errors
    const handleDialogChange = (value) => {
        setOpen(value);

        if (!value) {
            setError("");
        }
    };

    useEffect(() => {
        return () => {
            if (imagePreview) URL.revokeObjectURL(imagePreview);
        };
    }, [imagePreview]);

    return (
        <div className="max-w-6xl mx-auto bg-[#edf0f6] dark:bg-slate-950 px-4 py-8 md:px-10 ">

            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 mb-8">

                <div>
                    <h1 className="text-2xl md:text-3xl font-extrabold text-slate-800 dark:text-slate-100">Available Menus</h1>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-2"> Manage your restaurant menu items.</p>
                </div>

                {/* Add Menu Dialog */}
                <Dialog open={open} onOpenChange={handleDialogChange}>
                    <DialogTrigger asChild>
                        {/* Menu List */}
                        {restaurant && (
                            <Button className="px-5 py-5 text-white font-semibold bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700">
                                <Plus className="mr-2 h-5 w-5" />Add New Menu
                            </Button>
                        )}
                    </DialogTrigger>

                    <DialogContent className="sm:max-w-[500px] max-h-[90vh] overflow-y-auto bg-[#edf0f6] dark:bg-slate-900 border border-white/60 dark:border-slate-800 rounded-2xl shadow-[10px_10px_25px_#c5c9d2,-10px_-10px_25px_#ffffff] dark:shadow-[10px_10px_25px_#080d18,-10px_-10px_25px_#1c293d]">

                        <DialogHeader>
                            <div>
                                <DialogTitle className="text-xl font-bold text-slate-800 dark:text-white">Add A New Menu</DialogTitle>
                                <DialogDescription className="text-slate-500 dark:text-slate-400">Add a delicious item to your restaurant.</DialogDescription>
                            </div>
                        </DialogHeader>

                         <form onSubmit={handleSubmit} className="space-y-5">

                            {/* Menu Name */}
                            <div className="space-y-2">
                                <Label className="font-semibold text-slate-700 dark:text-slate-300">Menu Name</Label>

                                <Input
                                    type="text"
                                    name="title"
                                    value={formData.title}
                                    onChange={handleChange}
                                    placeholder="Enter menu name"
                                    className="h-11 rounded-xl bg-[#edf0f6] dark:bg-slate-800 border-none text-slate-800 dark:text-white shadow-[inset_4px_4px_8px_#c5c9d2,inset_-4px_-4px_8px_#ffffff] dark:shadow-[inset_4px_4px_8px_#080d18,inset_-4px_-4px_8px_#1c293d]"
                                />
                            </div>

                            {/* Description */}
                            <div className="space-y-2">
                                <Label className="font-semibold text-slate-700 dark:text-slate-300">Description</Label>

                                <Input
                                    type="text"
                                    name="description"
                                    value={formData.description}
                                    onChange={handleChange}
                                    placeholder="Enter menu description"
                                    className="h-11 rounded-xl bg-[#edf0f6] dark:bg-slate-800 border-none text-slate-800 dark:text-white shadow-[inset_4px_4px_8px_#c5c9d2,inset_-4px_-4px_8px_#ffffff] dark:shadow-[inset_4px_4px_8px_#080d18,inset_-4px_-4px_8px_#1c293d]"
                                />
                            </div>

                            {/* Price */}
                            <div className="space-y-2">
                                <Label className="font-semibold text-slate-700 dark:text-slate-300">Price (₹)</Label>

                                <Input
                                    type="number"
                                    name="price"
                                    min="0"
                                    value={formData.price}
                                    onChange={handleChange}
                                    placeholder="Enter menu price"
                                    className="h-11 rounded-xl bg-[#edf0f6] dark:bg-slate-800 border-none text-slate-800 dark:text-white shadow-[inset_4px_4px_8px_#c5c9d2,inset_-4px_-4px_8px_#ffffff] dark:shadow-[inset_4px_4px_8px_#080d18,inset_-4px_-4px_8px_#1c293d]"
                                />
                            </div>

                            {/* Category */}
                            <div className="space-y-2">
                                <Label className="font-semibold text-slate-700 dark:text-slate-300">Menu Category</Label>

                                <select
                                    name="category"
                                    value={formData.category}
                                    onChange={handleChange}
                                    className="w-full h-11 px-3 rounded-xl outline-none bg-[#edf0f6] dark:bg-slate-800 text-slate-800 dark:text-white border-none shadow-[inset_4px_4px_8px_#c5c9d2,inset_-4px_-4px_8px_#ffffff] dark:shadow-[inset_4px_4px_8px_#080d18,inset_-4px_-4px_8px_#1c293d]"
                                >
                                    <option value="">Select category</option>

                                    {MENU_CATEGORIES.map((category) => (
                                        <option key={category} value={category} > {category}</option>
                                    ))}
                                </select>
                            </div>

                            {/* Image */}
                            <div className="space-y-2">
                                <Label className="font-semibold text-slate-700 dark:text-slate-300">Menu Image</Label>

                                <label className="flex cursor-pointer items-center gap-3 rounded-2xl border-2 border-dashed border-violet-300 dark:border-slate-700 p-4 bg-[#edf0f6] dark:bg-slate-900 hover:border-violet-500 transition">

                                    {imagePreview ? (
                                        <img src={imagePreview} alt="Menu preview" className="w-16 h-16 rounded-xl object-cover"/>
                                    ) : (
                                        <div className="flex h-11 w-11 items-center justify-center rounded-xl text-violet-600 dark:text-violet-400 shadow-[4px_4px_8px_#cbd0d9,-4px_-4px_8px_#ffffff] dark:shadow-[4px_4px_8px_#080d17,-4px_-4px_8px_#182438]">
                                            <ImagePlus size={23} />
                                        </div>
                                    )}

                                    <div className="flex-1 min-w-0">
                                        <p className="text-sm font-semibold text-slate-700 dark:text-slate-200 break-all">
                                            {formData.image ? formData.image.name : "Click to upload menu image"}
                                        </p>

                                        <p className="text-xs text-slate-400 mt-1">PNG, JPG or WEBP</p>
                                    </div>

                                    <Input
                                        type="file"
                                        accept="image/*"
                                        name="image"
                                        className="hidden"
                                        onChange={handleImageChange}
                                    />
                                </label>
                            </div> 

                            {/* Error */}
                            {error && (<p className="text-sm font-semibold text-red-500">{error}</p>)}

                            {/* Submit */}
                            <DialogFooter>
                                <Button
                                    type="submit" disabled={loading}
                                    className="w-full h-9 rounded-xl text-white font-semibold bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700"
                                >
                                    {loading ? (
                                        <>
                                            <Loader2 className="mr-2 h-5 w-5 animate-spin" />Please Wait...
                                        </>
                                    ) : (
                                        <>
                                            <Plus className="mr-2 h-5 w-5" />Create Menu
                                        </>
                                    )}
                                </Button>
                            </DialogFooter>

                        </form>

                    </DialogContent>
                </Dialog>
            </div>

            {/* Menu List */}
            {restaurant ? (
                restaurant?.menus?.length > 0 ? (
                    <div className="grid grid-cols-1 gap-5">
                        {restaurant.menus.map((item) => (
                            <div key={item._id} className="flex flex-col md:flex-row md:items-center gap-4 p-4 rounded-2xl bg-[#edf0f6] dark:bg-slate-900 border border-white/60 dark:border-slate-800 shadow-[7px_7px_15px_#c9cdd5,-7px_-7px_15px_#ffffff] dark:shadow-[7px_7px_15px_#080d18,-7px_-7px_15px_#182338] transition-all duration-300 hover:-translate-y-1">

                                {/* Menu Image */}
                                <div className="w-full md:w-36 h-48 md:h-28 shrink-0 overflow-hidden rounded-xl shadow-[inset_3px_3px_6px_#c9cdd5,inset_-3px_-3px_6px_#ffffff] dark:shadow-[inset_3px_3px_6px_#080d18,inset_-3px_-3px_6px_#182338]">
                                    <img src={item.image} alt={item.title} className="w-full h-full object-cover"/>
                                </div>

                                {/* Menu Details */}
                                <div className="flex-1 min-w-0">
                                    <h2 className="font-bold text-lg text-slate-800 dark:text-slate-100">
                                        {item.title}
                                    </h2>

                                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                                        {item.description}
                                    </p>

                                    <h3 className="font-bold mt-3 text-slate-700 dark:text-slate-300">
                                        Price:
                                        <span className="ml-2 text-violet-600 dark:text-violet-400">
                                            ₹{item.price}
                                        </span>
                                    </h3>
                                </div>
                             
                                {/* Availability + Actions */}
                                <div className="flex flex-col gap-4 md:items-end">

                                    {/* Menu Availability Toggle */}
                                    <div className="flex items-center gap-3">
                                        <span className={`h-2.5 w-2.5 rounded-full ${ item.isAvailable ? "bg-emerald-500" : "bg-red-500"}`}/>

                                        <span className={`text-sm font-bold ${item.isAvailable ? "text-emerald-600 dark:text-emerald-400" : "text-red-500"}`}>
                                            {item.isAvailable ? "Available" : "Unavailable"}
                                        </span>

                                        <button
                                            type="button"
                                            role="switch"
                                            aria-checked={item.isAvailable}
                                            aria-label={`Toggle availability for ${item.title}`}
                                            disabled={availabilityLoadingId === item._id}
                                            onClick={() => toggleMenuAvailability(item._id)}
                                            className={`relative h-7 w-12 rounded-full transition-all duration-300 shadow-[inset_3px_3px_6px_#c5c9d2,inset_-3px_-3px_6px_#ffffff] dark:shadow-[inset_3px_3px_6px_#080d18,inset_-3px_-3px_6px_#1c293d] disabled:opacity-50 disabled:cursor-not-allowed
                                                ${item.isAvailable ? "bg-emerald-500" : "bg-red-400 dark:bg-red-700"}`}
                                        >
                                            <span
                                                className={`absolute top-1 h-5 w-5 rounded-full bg-white
                                                shadow-[2px_2px_5px_rgba(0,0,0,0.2)]
                                                transition-all duration-300
                                                ${item.isAvailable ? "left-6" : "left-1"}`}
                                            />
                                        </button>

                                        {availabilityLoadingId === item._id && (
                                            <Loader2 className="h-4 w-4 animate-spin text-violet-600" />
                                        )}
                                    </div>

                                    <div className="flex gap-3">
                                        <Button
                                            size="sm"
                                            variant="outline"
                                            onClick={() => {
                                                setSelectedMenu(item);
                                                setEditopen(true);
                                            }}
                                            className="rounded-lg bg-[#edf0f6] dark:bg-slate-800 hover:bg-violet-200 text-violet-600 dark:text-violet-400 border-none shadow-[4px_4px_8px_#c5c9d2,-4px_-4px_8px_#ffffff] dark:shadow-[4px_4px_8px_#080d18,-4px_-4px_8px_#1c293d]"
                                        >
                                            <Pencil className="w-4 h-4 mr-2" />Edit
                                        </Button>

                                        <Button
                                            size="sm"
                                            variant="outline"
                                            onClick={() => handleDelete(item._id)}
                                            className="rounded-lg text-red-500 bg-[#edf0f6] dark:bg-slate-900 border-none hover:bg-red-100 shadow-[4px_4px_8px_#c5c9d2,-4px_-4px_8px_#ffffff] dark:shadow-[4px_4px_8px_#080d18,-4px_-4px_8px_#1e293b]"
                                        >
                                            <Trash2 className="mr-2 h-4 w-4" /> Delete
                                        </Button>
                                    </div>

                                </div>                                
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="flex flex-col items-center justify-center py-20 px-4 rounded-2xl bg-[#edf0f6] dark:bg-slate-900 shadow-[inset_6px_6px_12px_#c9cdd5,inset_-6px_-6px_12px_#ffffff] dark:shadow-[inset_6px_6px_12px_#080d18,inset_-6px_-6px_12px_#182338]">
                        <div className="text-5xl mb-4">🍽️</div>
                        <h2 className="text-xl font-bold text-slate-700 dark:text-slate-200">No Menus Available</h2>
                        <p className="text-sm text-slate-500 dark:text-slate-400 mt-2 text-center">Start by adding your first restaurant menu.</p>
                    </div>
                )
            ) : (
                <div className="flex items-center justify-center py-20">
                    <h1 className="font-bold text-3xl md:text-5xl text-slate-700 dark:text-slate-300">Restaurant not found!</h1>
                </div>
            )}

            {/* Edit Menu */}
            <EditMenu
                selectedMenu={selectedMenu}
                editopen={editopen}
                setEditopen={setEditopen}
            />
        </div>
    )
}

export default AddMenu