import React, { useState } from "react";
import { ChevronDown, RotateCcw } from "lucide-react";
import { Button } from "./ui/button";
import { Checkbox } from "./ui/checkbox";
import { Label } from "./ui/label";

const CollapsibleFilter = ({
    title,
    options = [],
    selected = [],
    onChange,
    onReset,
    initialVisible = 5,
}) => {
    const [expanded, setExpanded] = useState(false);

    const visibleOptions = expanded? options : options.slice(0, initialVisible);

    const handleChange = (option, checked) => {
        if (checked) {
        if (!selected.includes(option)) {
            onChange([...selected, option]);
        }
        } else {
            onChange(selected.filter((item) => item !== option));
        }
    };

    return (
        <section className="w-full rounded-2xl p-4 sm:p-5 bg-[#edf0f6] dark:bg-slate-900 shadow-[6px_6px_12px_#c9ccd1,-6px_-6px_12px_#ffffff] dark:shadow-[6px_6px_12px_#080d17,-6px_-6px_12px_#182438]">

            <div className="flex items-center justify-between gap-2 mb-4">
                <h2 className="font-bold text-base sm:text-lg text-slate-800 dark:text-white">{title}</h2>

                <Button
                    type="button" variant="ghost" size="sm"
                    onClick={onReset}
                    className="h-8 px-2 text-violet-600 hover:bg-violet-100 dark:text-violet-400 dark:hover:bg-slate-800"
                >
                    <RotateCcw size={14} className="mr-1" />Reset
                </Button>
            </div>

            <div className="space-y-3">
                {visibleOptions.map((option) => (
                <div key={option} className="flex items-center gap-3">
                    <Checkbox
                        id={`${title}-${option}`}
                        checked={selected.includes(option)}
                        onCheckedChange={(checked) => handleChange(option, checked === true)}
                        className="border-2 border-slate-400 data-[state=checked]:bg-violet-600 data-[state=checked]:border-violet-600"
                    />

                    <Label htmlFor={`${title}-${option}`} className="text-sm font-medium cursor-pointer text-slate-700 dark:text-slate-300">
                        {option}
                    </Label>
                </div>
                ))}
            </div>

            {options.length > initialVisible && (
                <button
                    type="button"
                    onClick={() => setExpanded((prev) => !prev)}
                    aria-expanded={expanded}
                    className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl py-2 text-sm font-semibold text-violet-600 hover:bg-violet-100/70 dark:text-violet-400 dark:hover:bg-slate-800 transition-colors"
                >
                    {expanded ? "Show less" : `Show more (${options.length - initialVisible})`}
                    <ChevronDown size={17} className={`transition-transform duration-300 ${expanded ? "rotate-180" : ""}`}/>
                </button>
            )}

            <div className="mt-4 border-t border-slate-200 dark:border-slate-700 pt-3">
                <p className="text-xs text-slate-500 dark:text-slate-400">
                    {selected.length} cuisine(s) selected
                </p>
            </div>
        </section>
    );
};

export default CollapsibleFilter;