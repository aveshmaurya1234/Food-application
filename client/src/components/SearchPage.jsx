import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import FilterPage from "./FilterPage";
import { Input } from "./ui/input";
import { Globe, MapPin, Power, Search, X } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent, CardFooter,} from "./ui/card";
import { AspectRatio } from "./ui/aspect-ratio";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "./ui/badge";
import { useRestaurantStore } from "@/store/useRestaurant";
import CategoriesPage from "./CategoriesPage";


const SearchPage = () => {
    const { text } = useParams();
    const [searchQuery, setSearchQuery] = useState("");

    const {
        loading,
        searchRestaurant,
        searchTextRestaurant,
        setAppliedFilter,
        appliedFilter,
        appliedCategory,
        setAppliedCategory,
    } = useRestaurantStore();

    useEffect(() => {
        searchRestaurant(text || "", searchQuery, appliedFilter, appliedCategory);
    }, [text, appliedFilter, appliedCategory, searchRestaurant]);

    const handleSearch = (e) => {
        e.preventDefault();

        searchRestaurant(text || "", searchQuery, appliedFilter, appliedCategory);
    };

    const restaurants = searchTextRestaurant?.data || [];
    const safeAppliedFilter = Array.isArray(appliedFilter) ? appliedFilter : [];
    const safeAppliedCategory = Array.isArray(appliedCategory) ? appliedCategory : [];

    return (
        <div className="max-w-7xl mx-auto px-4 py-10 md:px-6 ">

            <div className="flex flex-col md:flex-row gap-6">

                {/* CUISINES and MENU_CATEGORIES Sidebar */}
                <div className="flex flex-col gap-6 w-full md:w-60 shrink-0">
                    <FilterPage />
                    <CategoriesPage />
                </div>

                {/* Search Results */}
                <main className="flex-1 min-w-0">

                    {/* Search Input */}
                    <form onSubmit={handleSearch} className="flex gap-3 items-center">
                        <div className="relative flex-1">
                            <Search size={19} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"/>

                            <Input
                                type="text"
                                value={searchQuery}
                                placeholder="Search restaurant by name, cuisines, city & country..."
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="h-10 pl-11 rounded-xl border-none bg-[#edf0f6] dark:bg-slate-900 text-slate-800 dark:text-white shadow-[inset_4px_4px_8px_#c9ccd1,inset_-4px_-4px_8px_#ffffff] dark:shadow-[inset_4px_4px_8px_#080d17,inset_-4px_-4px_8px_#182438] focus-visible:ring-2 focus-visible:ring-violet-500"
                            />
                        </div>

                        <Button type="submit" className="h-10 px-6 rounded-xl text-white bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 shadow-lg shadow-violet-500/20" >Search</Button>
                    </form>

                    {/* Result Heading and Selected Filters */}
                    <div className="flex flex-col gap-3 my-5">
                        <h1 className="text-lg font-bold text-slate-800 dark:text-white">{restaurants.length} Search Results Found</h1>

                        {/* Selected Cuisines */}
                        <div className="flex flex-wrap gap-2">
                            {safeAppliedFilter.map((filter) => (
                                <Badge key={filter} className="flex items-center gap-2 rounded-xl border border-violet-300 bg-violet-50 px-3 py-1.5 text-violet-700 dark:border-violet-800 dark:bg-slate-800 dark:text-violet-300" >
                                    {filter}

                                    <button
                                        type="button" aria-label={`Remove ${filter} filter`}
                                        onClick={() => setAppliedFilter(safeAppliedFilter.filter((item) => item !== filter))}
                                    >
                                        <X size={14} className="cursor-pointer hover:text-red-500" />
                                    </button>
                                </Badge>
                            ))}
                        </div>

                        {/* Selected Categories */}
                        <div className="flex flex-wrap gap-2">
                            {safeAppliedCategory.map((category) => (
                                <Badge key={category} className="flex items-center gap-2 rounded-xl border border-amber-300 bg-amber-50 px-3 py-1.5 text-amber-700 dark:border-amber-800 dark:bg-slate-800 dark:text-amber-300">
                                    {category}

                                    <button
                                        type="button" aria-label={`Remove ${category} filter`}
                                        onClick={() => setAppliedCategory(safeAppliedCategory.filter((item) => item !== category))}
                                    >
                                        <X size={14} className="cursor-pointer hover:text-red-500" />
                                    </button>
                                </Badge>
                            ))}
                        </div>
                        
                    </div>

                    {/* Restaurant Cards */}
                    {loading ? ( <SearchPageSkeleton /> ) : restaurants.length === 0 ? (
                        <NoResultFound searchText={searchQuery || text} />
                    ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">

                            {restaurants.map((item) => {
                                const isOpen = Boolean(item.isOpen);
                                return (
                                    <Card key={item._id} className="overflow-hidden rounded-2xl border-none bg-[#edf0f6] dark:bg-slate-900 shadow-[6px_6px_12px_#c9ccd1,-6px_-6px_12px_#ffffff] dark:shadow-[6px_6px_12px_#080d17,-6px_-6px_12px_#182438] hover:-translate-y-1 transition-all duration-300" >

                                        {/* Restaurant Image */}
                                        <div className="relative">
                                            <AspectRatio ratio={16 / 8}>
                                                <img src={item.imageUrl} alt={item.restaurantName} className="w-full h-full object-cover"/>
                                            </AspectRatio>
                                            <Badge className="absolute top-3 left-3 bg-violet-600 text-white border-none">Featured</Badge>
                                        </div>

                                        <CardContent className="px-4">

                                            <h2 className="text-xl font-bold text-slate-800 dark:text-white"> {item.restaurantName} </h2>

                                            <div className="flex items-center gap-2 mt-3 text-sm text-slate-600 dark:text-slate-400">
                                                <MapPin size={16} className="text-violet-500" />
                                                City:{""}<span className="font-medium">{item.city}</span>
                                            </div>

                                            <div className="flex items-center gap-2 mt-2 text-sm text-slate-600 dark:text-slate-400">
                                                <Globe size={16} className="text-violet-500" />
                                                Country:{""}<span className="font-medium">{item.country}</span>
                                            </div>

                                            <div className="flex flex-wrap gap-2 mt-4">
                                                {item.cuisines?.map((cuisine, index) => (
                                                    <Badge key={`${cuisine}-${index}`} className="border border-violet-300 bg-transparent text-violet-600 dark:border-violet-700 dark:text-violet-300" >{cuisine}</Badge>
                                                ))}
                                            </div>
                                        </CardContent>

                                        <CardFooter className="flex gap-4 justify-between border-t border-slate-200 dark:border-slate-800 px-4">
                                            {/* Restaurant Status */}
                                            <div className="flex items-center gap-2 py-2 px-3 rounded-xl bg-[#edf0f6] dark:bg-slate-900 shadow-[inset_3px_3px_7px_#c9ccd1,inset_-3px_-3px_7px_#ffffff] dark:shadow-[inset_3px_3px_7px_#080d17,inset_-3px_-3px_7px_#182438]">

                                                <div
                                                    className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                                                    isOpen
                                                        ? "bg-emerald-100 text-emerald-600 dark:bg-emerald-950 dark:text-emerald-400"
                                                        : "bg-red-100 text-red-600 dark:bg-red-950 dark:text-red-400"
                                                    }`}
                                                >
                                                    <Power size={21} />
                                                </div>

                                                <div className="flex items-center">
                                                    <p
                                                        className={`text-xs font-semibold ${
                                                        isOpen
                                                            ? "text-emerald-600 dark:text-emerald-400"
                                                            : "text-red-600 dark:text-red-400"
                                                        }`}
                                                    >
                                                        {isOpen ? "Currently Open" : "Currently Closed"}
                                                    </p>

                                                </div>
                                            </div>
                                            
                                            <Link to={`/restaurant/${item._id}`}>
                                                <Button className="rounded-xl px-5 text-white bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700"> View Menu</Button>
                                            </Link>
                                        </CardFooter>
                                    </Card>
                                )
                            })}

                        </div>
                    )}
                </main>
            </div>
        </div>
    );
};

export default SearchPage;


// Loading Skeleton
const SearchPageSkeleton = () => {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
            {[1, 2, 3, 4, 5, 6].map((item) => (
                <Card key={item} className="overflow-hidden rounded-2xl border-none bg-[#edf0f6] dark:bg-slate-900">
                    <AspectRatio ratio={16 / 9}>
                        <Skeleton className="w-full h-full" />
                    </AspectRatio>

                    <div className="p-4 space-y-3">
                        <Skeleton className="h-6 w-3/4" />
                        <Skeleton className="h-4 w-1/2" />
                        <Skeleton className="h-4 w-1/2" />

                        <div className="flex gap-2">
                            <Skeleton className="h-6 w-16" />
                            <Skeleton className="h-6 w-16" />
                            <Skeleton className="h-6 w-16" />
                        </div>

                        <Skeleton className="h-10 w-28 ml-auto" />
                    </div>
                </Card>
            ))}
        </div>
    );
};

// No Results
const NoResultFound = ({ searchText }) => {
    return (
        <div className="flex justify-center items-center min-h-72">
            <div className="text-center">
                <Search size={40} className="mx-auto mb-4 text-slate-400" />

                <h1 className="text-2xl font-bold text-slate-700 dark:text-white">No Restaurants Found</h1>
                <p className="mt-2 text-slate-500 dark:text-slate-400">We couldn't find any results for "{searchText}".</p>

                <Link to="/">
                    <Button className="mt-5 rounded-xl bg-violet-600 hover:bg-violet-700">Go Back Home</Button>
                </Link>
            </div>
        </div>
    );
};