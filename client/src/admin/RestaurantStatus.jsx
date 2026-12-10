import { useRestaurantStore } from "@/store/useRestaurant";
import { Loader2, Power } from "lucide-react";

const RestaurantStatus = ({ restaurant }) => {
    const { toggleRestaurantStatus, statusLoading } = useRestaurantStore();

    const isOpen = Boolean(restaurant?.isOpen);

    const handleToggleStatus = async () => {
        if (!restaurant?._id || statusLoading) return;
        await toggleRestaurantStatus(restaurant._id, !isOpen);
    };

    return (
        <div className="mb-8 rounded-2xl bg-[#edf0f6] p-4 shadow-[8px_8px_16px_#cbd0da,-8px_-8px_16px_#ffffff] dark:bg-slate-900 dark:shadow-[8px_8px_16px_#080d18,-8px_-8px_16px_#18243a]">

            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

                {/* Status Information */}
                <div className="flex items-center gap-4">

                    <div className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl
                        ${isOpen
                            ? "bg-emerald-100 text-emerald-600 dark:bg-emerald-950"
                            : "bg-red-100 text-red-600 dark:bg-red-950"
                        }
                        shadow-[inset_3px_3px_7px_#cbd0da, inset_-3px_-3px_7px_#ffffff] dark:shadow-none`}>

                        <Power size={25} />
                    </div>

                    <div>
                        <h2 className="text-lg font-bold text-slate-800 dark:text-white">Restaurant Availability</h2>

                        <div className="mt-1 flex items-center gap-2">
                            <span className={`h-2.5 w-2.5 rounded-full ${isOpen ? "bg-emerald-500" : "bg-red-500" }`}/>

                            <p className={`text-sm font-semibold
                                ${isOpen
                                    ? "text-emerald-600 dark:text-emerald-400"
                                    : "text-red-600 dark:text-red-400"
                                }`}>
                                {isOpen ? "Currently Open" : "Currently Closed"}
                            </p>
                        </div>

                        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Control your restaurant availability.</p>
                    </div>
                </div>

                {/* Toggle Button */}
                <button
                    type="button"
                    onClick={handleToggleStatus}
                    disabled={statusLoading}
                    className={`flex h-11 items-center justify-center gap-2 rounded-xl px-6 font-semibold text-white transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-60
                        ${isOpen
                            ? "bg-gradient-to-r from-red-500 to-rose-600 hover:from-red-600 hover:to-rose-700"
                            : "bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700"
                        }
                        shadow-[5px_5px_12px_#c5c9d2, -5px_-5px_12px_#ffffff] dark:shadow-[5px_5px_12px_#080d18, -5px_-5px_12px_#18243a]`}
                >
                    {statusLoading ? (
                        <>
                            <Loader2 size={18} className="animate-spin" />Updating...
                        </>
                    ) : (
                        <>
                            <Power size={18} />{isOpen ? "Close Restaurant" : "Open Restaurant"}
                        </>
                    )}
                </button>

            </div>
        </div>
    );
};

export default RestaurantStatus;