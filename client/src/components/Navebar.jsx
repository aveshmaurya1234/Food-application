import React from 'react'
import { Link } from 'react-router-dom'
import { Menubar, MenubarContent, MenubarItem, MenubarMenu, MenubarSeparator, MenubarTrigger } from './ui/menubar';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from './ui/dropdown-menu';
import { Button } from './ui/button';
import { HandPlatter, Home, Loader2, Menu, Moon, PackageCheck, ShoppingCart, SquareMenu, Sun, User, UtensilsCrossed } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Sheet, SheetClose, SheetContent, SheetFooter, SheetHeader, SheetTitle, SheetTrigger,} from "@/components/ui/sheet"
import { Separator } from './ui/separator';
import { useUserStore } from '@/store/userUserStore';
import { useCartStore } from '@/store/useCardStore';
import { useThemeStore } from '@/store/useThemeStore';


const Navebar = () => {
    const {user,loading,logout} = useUserStore()
    const {cart} = useCartStore()
    const setTheme = useThemeStore((state) => state.setTheme);
    const theme = useThemeStore((state) => state.theme);

    return (
        <header className="sticky top-0 z-50 border-b border-white/80 bg-[#edf0f6]/95 shadow-[0_5px_20px_rgba(148,163,184,0.18)] backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/95">
            <div className="max-w-6xl mx-auto px-5">
                <div className="flex items-center justify-between h-16">

                    {/* Logo */}
                    <Link to="/" className="flex items-center">
                        <img
                            src="../../../FoodMitra Fast Delivery Logo.png"
                            // src="../../../Fast Food Delivery Scooter Banner.png"
                            // src="../../../FoodMitra_ Your Food, Your Friend.png"
                            alt="FoodMitra Logo"
                            className="w-45 md:w-60 object-contain pt-3"
                        />
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center gap-8">

                        <nav className="flex items-center gap-3 text-slate-700 dark:text-slate-200">
                            <Link to="/" className="px-4 py-1.5 rounded-xl font-medium transition-all hover:bg-white hover:shadow-[4px_4px_10px_#cbd0da,-4px_-4px_10px_#ffffff] dark:hover:bg-slate-800 dark:hover:shadow-none"> Home </Link>
                            <Link to="/profile" className="px-4 py-1.5 rounded-xl font-medium transition-all hover:bg-white hover:shadow-[4px_4px_10px_#cbd0da,-4px_-4px_10px_#ffffff] dark:hover:bg-slate-800 dark:hover:shadow-none"> Profile </Link>
                            <Link to="/order/status" className="px-4 py-1.5 rounded-xl font-medium transition-all hover:bg-white hover:shadow-[4px_4px_10px_#cbd0da,-4px_-4px_10px_#ffffff] dark:hover:bg-slate-800 dark:hover:shadow-none"> Order </Link>

                            {user?.admin && (
                                <Menubar className="border-0 bg-transparent shadow-none">
                                    <MenubarMenu>
                                        <MenubarTrigger className="rounded-xl px-4 py-2 font-medium hover:bg-white hover:shadow-[4px_4px_10px_#cbd0da,-4px_-4px_10px_#ffffff] dark:hover:bg-slate-800 dark:hover:shadow-none">
                                            Dashboard
                                        </MenubarTrigger>

                                        <MenubarContent>
                                            <Link to="/admin/restaurant"><MenubarItem>Restaurant</MenubarItem> </Link>
                                            <MenubarSeparator />
                                            <Link to="/admin/menu"><MenubarItem>Menu</MenubarItem></Link>
                                            <MenubarSeparator />
                                            <Link to="/admin/orders"><MenubarItem>Order</MenubarItem></Link>
                                        </MenubarContent>
                                    </MenubarMenu>
                                </Menubar>
                            )}
                        </nav>

                        {/* Actions */}
                        <div className="flex items-center gap-4">

                            {/* Theme */}
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button 
                                        variant="outline" size="icon" 
                                        className="h-10 w-10 rounded-xl border border-white bg-[#edf0f6] text-slate-700 shadow-[5px_5px_10px_#cbd0da,-5px_-5px_10px_#ffffff] hover:bg-white dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:shadow-[4px_4px_10px_#080d18,-4px_-4px_10px_#202b40]" 
                                    >
                                        <Sun className="h-5 w-5 scale-100 rotate-0 transition-all dark:scale-0 dark:-rotate-90" />
                                        <Moon className="absolute h-5 w-5 scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0" />
                                        <span className="sr-only">Toggle theme</span>
                                    </Button>
                                </DropdownMenuTrigger>

                                <DropdownMenuContent align="end">
                                    <DropdownMenuItem onClick={() => setTheme("light")}>Light {theme === "light" && "✓"}</DropdownMenuItem>
                                    <DropdownMenuItem onClick={() => setTheme("dark")}>Dark {theme === "dark" && "✓"}</DropdownMenuItem>
                                    <DropdownMenuItem onClick={() => setTheme("system")}>System {theme === "system" && "✓"}</DropdownMenuItem>
                                </DropdownMenuContent>
                            </DropdownMenu>

                            {/* Cart */}
                            <Link to="/cart" className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-white bg-[#edf0f6] text-slate-700 shadow-[5px_5px_10px_#cbd0da,-5px_-5px_10px_#ffffff] transition-all hover:text-violet-600 dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:shadow-[4px_4px_10px_#080d18,-4px_-4px_10px_#202b40]">
                                <ShoppingCart size={21} />

                                {cart.length > 0 && (
                                    <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-violet-600 px-1 text-xs font-bold text-white">
                                        {cart.length}
                                    </span>
                                )}
                            </Link>

                            {/* Avatar */}
                            <Link to="/profile">
                                <Avatar className="h-11 w-11 border-2 border-white shadow-md dark:border-slate-700">
                                    <AvatarImage src={user?.profilePicture} />
                                    <AvatarFallback className="bg-violet-100 dark:bg-slate-800 text-violet-600 text-xl font-bold">
                                        {user?.fullname?.charAt(0)?.toUpperCase() || "U"}
                                    </AvatarFallback>
                                </Avatar>
                            </Link>

                            {/* Logout */}
                            {loading ? (
                                <Button disabled className="rounded-lg bg-red-500 hover:bg-red-600">
                                    <Loader2 className="mr-2 w-4 animate-spin" /> Please wait...
                                </Button>
                                ) : (
                                <Button onClick={logout} className="rounded-lg bg-violet-600 px-5 font-semibold text-white shadow-[0_5px_15px_rgba(124,58,237,0.25)] transition-all hover:bg-violet-700" >
                                    Logout
                                </Button>
                            )}
                        </div>
                    </div>

                    {/* Mobile Menu */}
                    <div className="md:hidden">
                        <MobileSheet />
                    </div>

                </div>
            </div>
        </header>
    );
}

export default Navebar

export function MobileSheet() {
    const {user, logout, loading} = useUserStore()
    const setTheme = useThemeStore((state) => state.setTheme);
    const theme = useThemeStore((state) => state.theme);


    return (
        <Sheet>
            <SheetTrigger asChild>
                <Button
                    size="icon" variant="outline"
                    className="h-12 w-12 rounded-2xl border border-white bg-[#edf0f6] text-slate-800 shadow-[5px_5px_12px_#cbd0da,-5px_-5px_12px_#ffffff] hover:bg-white dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:shadow-none"
                >
                    <Menu size={24} />
                </Button>
            </SheetTrigger>

            <SheetContent side="right" className="flex w-[85%] flex-col border-l border-white bg-[#edf0f6] px-6 dark:border-slate-800 dark:bg-slate-950 sm:max-w-sm" >

                {/* Header */}
                <SheetHeader className="mt-5">
                    <div className="flex items-center justify-between">
                        {/* Logo */}
                        <SheetTitle className="text-2xl font-extrabold tracking-tight text-slate-800 dark:text-white">
                            <Link to="/" className="flex items-center">
                                <img
                                    alt="FoodMitra Logo" src="../../../FoodMitra Fast Delivery Logo.png"
                                    // src="../../../Fast Food Delivery Scooter Banner.png"
                                    // src="../../../FoodMitra_ Your Food, Your Friend.png"
                                    className="w-45 md:w-60 object-contain pt-3"
                                />
                            </Link>
                        </SheetTitle>

                        {/* Theme */}
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button 
                                    variant="outline" size="icon" 
                                    className="h-10 w-10 rounded-xl border border-white bg-[#edf0f6] text-slate-700 shadow-[5px_5px_10px_#cbd0da,-5px_-5px_10px_#ffffff] hover:bg-white dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:shadow-[4px_4px_10px_#080d18,-4px_-4px_10px_#202b40]" 
                                >
                                    <Sun className="h-5 w-5 scale-100 rotate-0 transition-all dark:scale-0 dark:-rotate-90" />
                                    <Moon className="absolute h-5 w-5 scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0" />
                                    <span className="sr-only">Toggle theme</span>
                                </Button>
                            </DropdownMenuTrigger>

                            <DropdownMenuContent align="end">
                                <DropdownMenuItem onClick={() => setTheme("light")}>Light {theme === "light" && "✓"}</DropdownMenuItem>
                                <DropdownMenuItem onClick={() => setTheme("dark")}>Dark {theme === "dark" && "✓"}</DropdownMenuItem>
                                <DropdownMenuItem onClick={() => setTheme("system")}>System {theme === "system" && "✓"}</DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>
                </SheetHeader>

                <Separator className="my-6 bg-white dark:bg-slate-800" />

                {/* Navigation Links */}
                <nav className="flex flex-1 flex-col gap-5">

                    {[
                        { name: "Home", path: "/", Icon: Home },
                        { name: "Profile", path: "/profile", Icon: User },
                        { name: "Order", path: "/order/status", Icon: HandPlatter },
                        { name: "Cart", path: "/cart", Icon: ShoppingCart },
                    ].map(({ name, path, Icon }) => (

                        <SheetClose asChild key={name}>
                            <Link to={path} className="flex items-center gap-4 rounded-2xl border border-white bg-[#edf0f6] px-5 py-4 font-semibold text-slate-700 shadow-[6px_6px_12px_#cbd0da,-6px_-6px_12px_#ffffff] transition-all hover:translate-y-[-2px] hover:text-violet-600 hover:shadow-[3px_3px_8px_#cbd0da,-3px_-3px_8px_#ffffff] active:shadow-inner dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:shadow-[5px_5px_12px_#080d18,-5px_-5px_12px_#202b40] dark:hover:text-violet-400" >
                                                                        {/* `Cart (${cart.length}) ` */}
                                <Icon size={22} /><span>{name === "Cart" ? ` Cart(0) ` : name}</span>
                            </Link>
                        </SheetClose>
                    ))}

                    {user?.admin && (
                        <>
                            {[
                                { name: "Menu", path: "/admin/menu", Icon: SquareMenu },
                                { name: "Restaurant", path: "/admin/restaurant", Icon: UtensilsCrossed },
                                { name: "Restaurant Orders", path: "/admin/orders", Icon: PackageCheck },
                            ].map(({ name, path, Icon }) => (
                                <SheetClose asChild key={name}>
                                    <Link to={path} className="flex items-center gap-4 rounded-2xl border border-white bg-[#edf0f6] px-5 py-4 font-semibold text-slate-700 shadow-[6px_6px_12px_#cbd0da,-6px_-6px_12px_#ffffff] transition-all hover:text-violet-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:shadow-[5px_5px_12px_#080d18,-5px_-5px_12px_#202b40]" >
                                        <Icon size={22} /><span>{name}</span>
                                    </Link>
                                </SheetClose>
                            ))}
                        </>
                    )}
                </nav>

                <Separator className="my-5 bg-white dark:bg-slate-800" />

                {/* User Profile & Logout */}
                <SheetFooter className="flex flex-col gap-5">

                    <Link to="/profile" className="flex items-center gap-3">
                        <Avatar className="h-12 w-12 border-2 border-white shadow-md">
                            <AvatarImage src={user?.profilePicture} />
                            <AvatarFallback>CN</AvatarFallback>
                        </Avatar>

                        <div>
                            <h1 className="font-bold text-slate-800 dark:text-white">{user?.fullname || user?.username || "User"}</h1>
                            <p className="text-sm text-slate-500 dark:text-slate-400">View Profile</p>
                        </div>
                    </Link>

                    {loading ? (
                        <Button disabled className="w-full rounded-xl bg-red-500">
                            <Loader2 className="mr-2 w-4 animate-spin" /> Please wait...
                        </Button>
                    ) : (
                        <SheetClose asChild>
                            <Button onClick={logout} className="w-full rounded-xl bg-violet-600 py-6 font-semibold text-white shadow-lg hover:bg-violet-700" >Logout </Button>
                        </SheetClose>
                    )}

                </SheetFooter>
            </SheetContent>
        </Sheet>
    );
}