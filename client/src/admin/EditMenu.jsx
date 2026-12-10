import React, { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useMenuStore } from "@/store/useMenuStore";
import { Loader2, Save, X, ImagePlus, } from 'lucide-react'

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import { menuSchema } from "@/schema/menuSchema";
import { MENU_CATEGORIES } from "@/constant/foodOptions";

const EditMenu = ({ selectedMenu, editopen, setEditopen }) => {  

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    price: "",
    category: "",
    image: undefined,
  });

  const [error, setError] = useState("");
  const [imagePreview, setImagePreview] = useState("");
  const { loading, editMenu } = useMenuStore();
    
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev, [name]: value,
    }));
  };

  // Handle image
  const handleImageChange = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Please select a valid image.");
      e.target.value = "";
      return;
    }

    setError("");

    setFormData((prev) => ({
      ...prev, image: file,
    }));

    setImagePreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const result = menuSchema.safeParse(formData)
    
    if (!result.success) {
        setError(result.error.issues[0].message)
        return
    }

    if (!selectedMenu?._id) {
      setError("Menu not found.");
      return;
    }

    try {
      const formdata = new FormData();

      formdata.append("title", formData.title.trim());
      formdata.append("description", formData.description.trim());
      formdata.append("price", formData.price);
      formdata.append("category", formData.category);

      // Image is optional while editing
      if (formData.image instanceof File) {
          formdata.append("image", formData.image);
      }

      const success = await editMenu(selectedMenu._id, formdata);

      if (success) {
            setEditopen(false);
            setError("");
        }
    } catch (error) {
      console.error("Edit menu error:", error);
      setError( error.response?.data?.message || error.message || 'Failed to Edit menu.')
    }
  };

  // Load selected menu details
  useEffect(() => {
    if (!selectedMenu) return;

    setFormData({
      title: selectedMenu.title || "",
      description: selectedMenu.description || "",
      price: String(selectedMenu.price ?? ""),
      category: selectedMenu.category || "",
      image: null,
    });

    setImagePreview(selectedMenu.image || "");
    setError("");
  }, [selectedMenu]);

  // Cleanup temporary image preview URLs
  useEffect(() => {
    return () => {
      if (imagePreview?.startsWith("blob:")) {
        URL.revokeObjectURL(imagePreview);
      }
    };
  }, [imagePreview]);

  return (
      <Dialog open={editopen} onOpenChange={(value) => {
          setEditopen(value);
          if (!value) setError("");
        }}
      >
          <DialogContent className="sm:max-w-[500px] max-h-[90vh] overflow-y-auto bg-[#edf0f6] dark:bg-slate-900 border border-white/60 dark:border-slate-800 rounded-2xl shadow-[10px_10px_25px_#c5c9d2,-10px_-10px_25px_#ffffff] dark:shadow-[10px_10px_25px_#080d18,-10px_-10px_25px_#1c293d]">

              {/* Header */}
              <DialogHeader className="space-y-3 text-left ">
                  <div>
                      <DialogTitle className="text-2xl font-bold text-slate-800 dark:text-slate-100">Edit Menu</DialogTitle>
                      <DialogDescription className="text-sm text-slate-500 dark:text-slate-400">Update your menu details and make your restaurant stand out.</DialogDescription>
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
                          <option value="" >Select category</option>

                          {MENU_CATEGORIES.map((category) => (
                              <option key={category} value={category} > {category}</option>
                          ))}
                      </select>
                  </div>

                  {/* Image */}
                  <div className="space-y-2">
                      <Label className="font-semibold text-slate-700 dark:text-slate-300">Menu Image</Label>

                      <label className="flex cursor-pointer items-center gap-3 rounded-2xl border-2 border-dashed border-violet-300 dark:border-slate-700 p-2 bg-[#edf0f6] dark:bg-slate-900 hover:border-violet-500 transition">

                          {imagePreview ? (
                              <img src={imagePreview} alt="Menu preview" className="w-14 h-14 rounded-xl object-cover"/>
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
                  {error && (<p role="alert" className="text-sm font-semibold text-red-500">{error}</p>)}

                  {/* Submit */}
                  <DialogFooter className=" flex flex-row gap-5 w-full">
                    <Button
                      type="button"
                      variant="outline"
                      disabled={loading}
                      onClick={() => setEditopen(false)}
                      className="flex-1 rounded-xl bg-[#edf0f6] dark:bg-slate-800 border-none text-slate-600 dark:text-slate-300 shadow-[4px_4px_8px_#cbd0d9,-4px_-4px_8px_#ffffff] dark:shadow-[4px_4px_8px_#080d17,-4px_-4px_8px_#182438]"
                    >
                      <X className="w-4 h-4 mr-2" />Cancel
                    </Button>

                    <Button
                      type="submit" disabled={loading}
                      className="flex-1 rounded-xl text-white font-semibold bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700"
                    >
                      {loading ? (
                        <>
                          <Loader2 className="w-4 h-4 mr-2 animate-spin" />Updating...
                        </>
                      ) : (
                        <>
                          <Save className="w-4 h-4 mr-2" />Update Menu
                        </>
                      )}
                    </Button>
                  </DialogFooter>

              </form>

          </DialogContent>
      </Dialog>
  );
}

export default EditMenu;