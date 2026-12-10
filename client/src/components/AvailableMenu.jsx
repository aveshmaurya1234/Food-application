import React from "react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { useCartStore } from "@/store/useCardStore";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import {ShoppingCart, CheckCircle2, XCircle } from "lucide-react";


const normalizeCategory = (value = "") => value.trim().toLowerCase();

const AvailableMenu = ({ menus = [], isOpen, selectedCategory = "" }) => {
  const { addToCart } = useCartStore();
  const navigate = useNavigate();

  const filteredMenus = selectedCategory
    ? menus.filter((menu) => normalizeCategory(menu.category) === normalizeCategory(selectedCategory))
    : menus;

  const handleAddToCart = (menu) => {
    if (!isOpen) {
      toast.error("This restaurant is currently closed.");
      return;
    }

    if (!menu.isAvailable) {
      toast.error("This menu is currently unavailable.");
      return;
    }

    addToCart(menu);
    navigate("/cart");
  };

  return (
    <div>
      <div className="flex items-center gap-3 mb-7">
        <div className="p-3 rounded-xl bg-[#edf0f6] dark:bg-slate-900 text-violet-600 dark:text-violet-400 shadow-[5px_5px_10px_#c5c9d2,-5px_-5px_10px_#ffffff] dark:shadow-[5px_5px_10px_#080d18,-5px_-5px_10px_#1c293d]">
          <ShoppingCart className="w-6 h-6" />
        </div>

        <div>
          <h2 className="text-2xl font-extrabold text-slate-800 dark:text-white">Available Menu</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">Explore delicious food and order your favourites.</p>
        </div>
      </div>

      {filteredMenus.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 px-5 rounded-2xl bg-[#edf0f6] dark:bg-slate-900 shadow-[inset_6px_6px_12px_#c9cdd5,inset_-6px_-6px_12px_#ffffff] dark:shadow-[inset_6px_6px_12px_#080d18,inset_-6px_-6px_12px_#182338]">
          <div className="text-5xl mb-4">🍽️</div>
          <h3 className="text-lg font-bold text-slate-700 dark:text-slate-200">No Menu Items Found</h3>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-2 text-center">
            {selectedCategory
              ? `No ${selectedCategory} items are available in this restaurant.`
              : "Currently, no food items are available. Please check back later."}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredMenus.map((menu) => (
            <Card
              key={menu._id}
              className=" overflow-hidden rounded-2xl border border-white/60 dark:border-slate-800 bg-[#edf0f6] dark:bg-slate-900 shadow-[7px_7px_15px_#cbd0d9,-7px_-7px_15px_#ffffff] dark:shadow-[7px_7px_15px_#080d18,-7px_-7px_15px_#172235] transition-all duration-300 hover:-translate-y-1"
            >
              <div className="mx-4 mt-4 h-48 overflow-hidden rounded-xl">
                <img
                  src={menu.image} alt={menu.title}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                />
              </div>

              <div className="p-4">
                <h3 className="text-lg font-bold text-slate-800 dark:text-white">{menu.title}</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 line-clamp-2 min-h-10 mt-2">{menu.description}</p>

                <div className="flex flex-wrap items-center justify-between gap-2 mt-4">
                  <p className="text-lg font-extrabold text-violet-600 dark:text-violet-400">₹{menu.price}
                    <span className="ml-2 text-sm font-semibold">{" ."}{menu.category}</span>
                  </p>

                  {menu.isAvailable ? (
                    <span className="inline-flex items-center gap-1 rounded-full px-2 py-1 text-xs font-semibold bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400">
                      <CheckCircle2 className="w-3 h-3" />Available
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 rounded-full px-2 py-1 text-xs font-semibold bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-400">
                      <XCircle className="w-3 h-3" />Unavailable
                    </span>
                  )}
                </div>

                <Button
                  type="button"
                  disabled={!isOpen || !menu.isAvailable}
                  onClick={() => handleAddToCart(menu)}
                  className="w-full mt-5 rounded-xl text-white font-semibold bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 shadow-lg shadow-violet-500/20 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <ShoppingCart className="w-4 h-4 mr-2" />
                  {!isOpen ? "Restaurant Closed" : menu.isAvailable ? "Add to Cart" : "Currently Unavailable"}
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default AvailableMenu;