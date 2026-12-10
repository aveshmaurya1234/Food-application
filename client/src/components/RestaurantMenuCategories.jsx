import React from "react";
import { ChevronDown, RotateCcw } from "lucide-react";

const RestaurantMenuCategories = ({
    categories = [],
    selectedCategory,
    onSelect,
}) => {
    const [expanded, setExpanded] = React.useState(false);
    const visibleCategories = expanded ? categories : categories.slice(0, 5);

    if (categories.length === 0) return null;

    return (
        <div className="mb-7 rounded-2xl p-4 bg-[#edf0f6] dark:bg-slate-900 shadow-[inset_4px_4px_8px_#c9ccd1,inset_-4px_-4px_8px_#ffffff] dark:shadow-[inset_4px_4px_8px_#080d17,inset_-4px_-4px_8px_#182438]">

        <div className="flex items-center justify-between mb-3">
            <h3 className="font-bold text-slate-800 dark:text-white">Filter by Category</h3>

            {selectedCategory && (
                <button
                    type="button"
                    onClick={() => onSelect("")}
                    className="flex items-center gap-1 text-xs font-semibold text-violet-600"
                >
                    <RotateCcw size={13} /> Clear
                </button>
            )}
        </div>

        <div className="flex flex-wrap gap-2">
            <button
                type="button"
                onClick={() => onSelect("")}
                className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${
                    !selectedCategory
                    ? "bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-md"
                    : "bg-[#edf0f6] text-slate-700 shadow-[3px_3px_7px_#c9ccd1,-3px_-3px_7px_#ffffff] dark:bg-slate-900 dark:text-slate-300 dark:shadow-[3px_3px_7px_#080d17,-3px_-3px_7px_#182438]"
                }`}
            >
                All
            </button>

            {visibleCategories.map((category) => (
                <button
                    key={category}
                    type="button"
                    onClick={() => onSelect(category)}
                    className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${
                    selectedCategory === category
                        ? "bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-md"
                        : "bg-[#edf0f6] text-slate-700 shadow-[3px_3px_7px_#c9ccd1,-3px_-3px_7px_#ffffff] dark:bg-slate-900 dark:text-slate-300 dark:shadow-[3px_3px_7px_#080d17,-3px_-3px_7px_#182438]"
                    }`}
                >
                    {category}
                </button>
            ))}
        </div>

        {categories.length > 5 && (
            <button
                type="button"
                onClick={() => setExpanded((prev) => !prev)}
                aria-expanded={expanded}
                className="mt-3 flex items-center gap-1 text-sm font-semibold text-violet-600 dark:text-violet-400"
            >
                {expanded ? "Show less" : "Show more"}
                <ChevronDown size={16} className={`transition-transform ${expanded ? "rotate-180" : ""}`}/>
            </button>
        )}
        </div>
    );
};

export default RestaurantMenuCategories;