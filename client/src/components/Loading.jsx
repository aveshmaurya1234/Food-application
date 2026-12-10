import React from 'react';
import { LoaderCircle } from 'lucide-react';

const Loading = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#edf0f6] dark:bg-slate-950 transition-colors duration-300">
      <div className="flex flex-col items-center gap-6">

        {/* Neumorphism Loader */}
        <div className="w-28 h-28 rounded-full flex items-center justify-center bg-[#edf0f6] dark:bg-slate-900 shadow-[8px_8px_16px_#c8cbd1,-8px_-8px_16px_#ffffff] dark:shadow-[8px_8px_16px_#080d16,-8px_-8px_16px_#182438]">

          <div className="w-20 h-20 rounded-full flex items-center justify-center bg-[#edf0f6] dark:bg-slate-900 shadow-[inset_5px_5px_10px_#c8cbd1,inset_-5px_-5px_10px_#ffffff] dark:shadow-[inset_5px_5px_10px_#080d16,inset_-5px_-5px_10px_#182438]">
            <LoaderCircle size={42} strokeWidth={2.5} className="text-violet-600 dark:text-violet-400 animate-spin"/>
          </div>
        </div>

        {/* Loading Text */}
        <div className="text-center space-y-2">
          <h2 className="text-xl font-bold tracking-wide text-slate-800 dark:text-slate-100">FoodMitra</h2>
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Preparing something delicious...</p>
        </div>

        {/* Loading Dots */}
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-violet-500 animate-bounce" />
          <span className="w-2 h-2 rounded-full bg-violet-500 animate-bounce [animation-delay:150ms]" />
          <span className="w-2 h-2 rounded-full bg-violet-500 animate-bounce [animation-delay:300ms]" />
        </div>

      </div>
    </div>
  );
};

export default Loading;
