import React, { useState } from 'react'
import { Input } from './ui/input'
import { Search } from 'lucide-react'
import { Button } from './ui/button'
import { useNavigate } from 'react-router-dom'

const HeroSection = () => {
    const [search, setSearch] = useState("")
    const navigate = useNavigate()

  return (
    <section className="max-w-6xl mx-auto m-4 px-5 py-10 md:p-10 rounded-3xl bg-[#edf0f6] dark:bg-slate-950">

      <div className="flex flex-col md:flex-row items-center justify-center gap-12 md:gap-0">

        {/* Left Content */}
        <div className="flex flex-col gap-6 md:w-[50%]">

          <div className="flex flex-col gap-4">

            <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold leading-tight tracking-tight text-slate-800 dark:text-slate-100">
              Online Food Delivery 
              <span className="block text-violet-600 dark:text-violet-400">Ab Gaon Se Shehar Tak!</span>
              <span className="block font-bold ">– Har Bite Mein Swad!</span>
            </h1>

            <p className="text-base font-serif md:text-lg leading-relaxed text-slate-500 dark:text-slate-400">
              Ab apne favourite restaurant ka delicious food order karein. Pizza, Burger, Biryani aur bahut kuch, bas ek click mein aapke ghar!
            </p>

            <span className="block font-semibold text-base text-slate-500 dark:text-slate-400">
              Discover your favourite food and restaurants...
            </span>

          </div>

          {/* Search Bar */}
          <div className="flex items-center w-full rounded-full border border-white bg-[#edf0f6] p-1.5 shadow-[7px_7px_15px_#cbd0da,-7px_-7px_15px_#ffffff] transition-all focus-within:shadow-[inset_4px_4px_8px_#cbd0da,inset_-4px_-4px_8px_#ffffff] dark:border-slate-800 dark:bg-slate-900 dark:shadow-[5px_5px_12px_#080d18,-5px_-5px_12px_#202b40]">

            <Input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && search.trim()) {
                  navigate(`/search/${encodeURIComponent(search.trim())}`);
                }
              }}
              placeholder="Search restaurant by name, city & country..."
              className="h-9 flex-1 rounded-full border-none bg-transparent px-4 text-sm md:text-base text-slate-800 placeholder:text-slate-400 shadow-none focus-visible:ring-0 focus-visible:ring-offset-0 dark:text-white dark:placeholder:text-slate-500"
            />

            <Button
              onClick={() => {
                if (search.trim()) {
                  navigate(`/search/${encodeURIComponent(search.trim())}`);
                }
              }}
              className="h-9 rounded-full bg-gradient-to-r from-violet-600 to-indigo-600 px-5 md:px-7 font-semibold text-white shadow-[0_4px_12px_rgba(124,58,237,0.3)] transition-all hover:scale-105 hover:from-violet-700 hover:to-indigo-700"
            >
              <Search size={18} className="mr-2" />Search
            </Button>

          </div>

        </div>

        {/* Right Image */}
        <div className="flex justify-center items-center md:w-[50%]">
          <img
            className="w-full object-contain drop-shadow-[0_20px_25px_rgba(100,116,139,0.20)] transition-transform duration-500 hover:scale-105"
            src="../../../Gourmet Sesame Cheeseburger Cutout.png"
            alt="Delicious FoodMitra Burger"
          />
        </div>

      </div>

    </section>
  );
}

export default HeroSection