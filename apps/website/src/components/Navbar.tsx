"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "./ui/button";
import { cn } from "@/lib/utils";
import { Menu, MapPin, Search, Navigation, Building2, Palmtree, Mountain, Landmark, X, SlidersHorizontal, ChevronLeft, Home, Heart, User, HelpCircle, Phone, Info } from "lucide-react";

// Suggested destinations data
const SUGGESTED_DESTINATIONS = [
    { id: "nearby", name: "Nearby", subtitle: "Find what's around you", icon: Navigation, color: "bg-neutral-100" },
    { id: "shamirpet", name: "Shamirpet, Hyderabad", subtitle: "Popular lakeside destination", icon: Palmtree, color: "bg-green-50" },
    { id: "shankarpalli", name: "Shankarpalli, Hyderabad", subtitle: "For peaceful farmstays", icon: Mountain, color: "bg-amber-50" },
    { id: "chevella", name: "Chevella, Hyderabad", subtitle: "Popular with families", icon: Building2, color: "bg-blue-50" },
    { id: "vikarabad", name: "Vikarabad, Telangana", subtitle: "For nature lovers", icon: Landmark, color: "bg-purple-50" },
];

const FILTERS = [
    { id: "all", label: "All" },
    { id: "pool", label: "With Pool" },
    { id: "pet", label: "Pet Friendly" },
    { id: "catering", label: "Catering" },
];

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileNavHidden, setMobileNavHidden] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
    const [navMenuOpen, setNavMenuOpen] = useState(false);
    const [whereDropdownOpen, setWhereDropdownOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    const [activeFilter, setActiveFilter] = useState("all");
    const pathname = usePathname();
    const isPropertiesPage = pathname === "/properties";
    const whereRef = useRef<HTMLDivElement>(null);
    const lastScrollY = useRef(0);

    useEffect(() => {
        const handleScroll = () => {
            const currentScrollY = window.scrollY;
            setScrolled(currentScrollY > 50);

            // Hide on scroll down, show on scroll up (mobile only) - responds quickly
            if (currentScrollY > lastScrollY.current + 5 && currentScrollY > 20) {
                setMobileNavHidden(true);
            } else if (currentScrollY < lastScrollY.current - 5) {
                setMobileNavHidden(false);
            }
            lastScrollY.current = currentScrollY;
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            if (whereRef.current && !whereRef.current.contains(e.target as Node)) {
                setWhereDropdownOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    useEffect(() => {
        setNavMenuOpen(false);
        setWhereDropdownOpen(false);
        setMobileMenuOpen(false);
        setMobileSearchOpen(false);
    }, [pathname]);

    const navLinks = [
        { name: "View Properties", href: "/properties", icon: Home },
        { name: "FAQ", href: "/faq", icon: HelpCircle },
        { name: "About", href: "/about", icon: Info },
        { name: "Contact", href: "/contact", icon: Phone },
    ];

    const handleSelectDestination = (dest: typeof SUGGESTED_DESTINATIONS[0]) => {
        setSearchQuery(dest.name);
        setWhereDropdownOpen(false);
    };

    return (
        <>
            {/* MOBILE NAVBAR - Floating Pill - Hides on scroll down, shows on scroll up */}
            <nav className={cn(
                "lg:hidden fixed left-4 right-4 z-50 transition-all duration-300",
                mobileNavHidden ? "-top-24 opacity-0" : "top-4 opacity-100"
            )}>
                <div className={cn(
                    "flex items-center justify-between rounded-full px-3 py-1 backdrop-blur-md",
                    scrolled
                        ? "bg-white/95 shadow-lg border border-neutral-100"
                        : "bg-[#F5F5F5]/95 shadow-sm border border-transparent"
                )}>
                    {/* Logo + Text */}
                    <Link href="/" className="flex items-center gap-1 shrink-0">
                        <img
                            src="/logo red.png"
                            alt="Basera"
                            className="h-[72px] w-auto object-contain -ml-4 -my-4"
                        />
                        <span className="text-lg font-bold tracking-tight text-black font-nunito -ml-4">
                            baserastays
                        </span>
                    </Link>


                    {/* Right Side */}
                    <div className="flex items-center gap-2">
                        {/* Search Button - Properties Page Only */}
                        {isPropertiesPage && (
                            <button
                                onClick={() => setMobileSearchOpen(true)}
                                className="p-2.5 bg-white rounded-full shadow-sm border border-neutral-100 hover:shadow-md transition-all"
                            >
                                <Search className="w-5 h-5 text-neutral-700" />
                            </button>
                        )}

                        {/* Menu Button */}
                        <button
                            onClick={() => setMobileMenuOpen(true)}
                            className="flex items-center gap-2 px-3 py-2 rounded-full border border-neutral-200 bg-white shadow-sm hover:shadow-md transition-all"
                        >
                            <Menu className="w-4 h-4 text-neutral-600" />
                            <div className="w-7 h-7 rounded-full bg-neutral-800 flex items-center justify-center">
                                <span className="text-xs font-semibold text-white">G</span>
                            </div>
                        </button>
                    </div>
                </div>
            </nav>

            {/* DESKTOP NAVBAR */}
            <nav className={cn(
                "hidden lg:block fixed left-0 right-0 z-50",
                isPropertiesPage ? "top-0" : "top-4"
            )}>
                <div className={cn(
                    "mx-auto",
                    isPropertiesPage ? "max-w-full px-0" : "max-w-5xl px-4"
                )}>
                    <div className={cn(
                        "flex items-center justify-between backdrop-blur-md",
                        isPropertiesPage
                            ? "bg-white border-b border-neutral-100 shadow-sm px-6 py-3"
                            : cn(
                                "rounded-full px-6 py-2",
                                scrolled
                                    ? "bg-white/90 shadow-lg border border-neutral-100"
                                    : "bg-[#F5F5F5]/90 shadow-sm border border-transparent"
                            )
                    )}>
                        {/* Logo + Text */}
                        <Link href="/" className="flex items-center gap-2 shrink-0">
                            <img
                                src="/logo red.png"
                                alt="Basera"
                                className="h-16 -ml-5 -mr-4 w-auto object-contain"
                            />
                            <span className="text-lg font-bold tracking-tight text-black font-nunito">
                                baserastays
                            </span>
                        </Link>

                        {/* Center: Search Bar on Properties, Nav Links otherwise */}
                        <div className="flex-1 flex justify-center mx-6">
                            {isPropertiesPage ? (
                                /* Airbnb-style Search Bar */
                                <div className="bg-white rounded-full border border-neutral-300 shadow-sm flex items-center max-w-2xl w-full hover:shadow-md transition-shadow">
                                    <div ref={whereRef} className="relative flex-1">
                                        <button
                                            onClick={() => setWhereDropdownOpen(!whereDropdownOpen)}
                                            className={cn(
                                                "w-full px-6 py-3 text-left rounded-l-full transition-colors",
                                                whereDropdownOpen ? "bg-neutral-100" : "hover:bg-neutral-50"
                                            )}
                                        >
                                            <label className="text-xs font-semibold text-neutral-800 block">Where</label>
                                            <input
                                                type="text"
                                                value={searchQuery}
                                                onChange={(e) => setSearchQuery(e.target.value)}
                                                onFocus={() => setWhereDropdownOpen(true)}
                                                placeholder="Search destinations"
                                                className="bg-transparent text-neutral-600 text-sm focus:outline-none w-full placeholder:text-neutral-400"
                                            />
                                        </button>
                                        {whereDropdownOpen && (
                                            <div className="absolute top-full left-0 mt-3 w-[400px] bg-white rounded-3xl shadow-2xl border border-neutral-200 p-4 z-[100]">
                                                <p className="text-xs font-semibold text-neutral-500 mb-3 px-2">Suggested destinations</p>
                                                <div className="space-y-1">
                                                    {SUGGESTED_DESTINATIONS.map((dest) => {
                                                        const Icon = dest.icon;
                                                        return (
                                                            <button
                                                                key={dest.id}
                                                                onClick={() => handleSelectDestination(dest)}
                                                                className="w-full flex items-center gap-4 p-3 rounded-xl hover:bg-neutral-50 transition-colors text-left"
                                                            >
                                                                <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center", dest.color)}>
                                                                    <Icon className="w-5 h-5 text-neutral-700" />
                                                                </div>
                                                                <div>
                                                                    <p className="font-semibold text-neutral-900">{dest.name}</p>
                                                                    <p className="text-sm text-neutral-500">{dest.subtitle}</p>
                                                                </div>
                                                            </button>
                                                        );
                                                    })}
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                    <div className="h-8 w-px bg-neutral-300" />
                                    <button className="flex-1 px-6 py-3 text-left hover:bg-neutral-50 transition-colors">
                                        <label className="text-xs font-semibold text-neutral-800 block">When</label>
                                        <p className="text-neutral-500 text-sm">Any weekend</p>
                                    </button>
                                    <div className="h-8 w-px bg-neutral-300" />
                                    <div className="flex items-center gap-2 pl-6 pr-2 py-2">
                                        <button className="flex-1 py-1 text-left hover:bg-neutral-50 transition-colors rounded-lg px-2">
                                            <label className="text-xs font-semibold text-neutral-800 block">Who</label>
                                            <p className="text-neutral-500 text-sm">Add guests</p>
                                        </button>
                                        <button className="bg-[#FF385C] hover:bg-[#E31C5F] text-white rounded-full h-12 px-4 flex items-center gap-2 font-semibold shadow-md transition-all">
                                            <Search className="w-4 h-4" />
                                            <span className="text-sm">Search</span>
                                        </button>
                                    </div>
                                </div>
                            ) : (
                                <div className="flex items-center gap-6">
                                    {navLinks.map((link) => (
                                        <Link key={link.name} href={link.href} className="text-sm font-medium text-neutral-600 hover:text-[#FF385C] transition-colors font-inter">
                                            {link.name}
                                        </Link>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Right Section */}
                        <div className="flex items-center gap-3">
                            {isPropertiesPage ? (
                                <div className="relative">
                                    <button
                                        onClick={() => setNavMenuOpen(!navMenuOpen)}
                                        className="flex items-center gap-2 px-3 py-2 rounded-full border border-neutral-200 hover:shadow-md bg-white transition-shadow"
                                    >
                                        <Menu className="w-4 h-4 text-neutral-600" />
                                        <div className="w-8 h-8 rounded-full bg-neutral-800 flex items-center justify-center">
                                            <span className="text-xs font-semibold text-white">G</span>
                                        </div>
                                    </button>
                                    {navMenuOpen && (
                                        <div className="absolute right-0 top-14 w-56 bg-white rounded-2xl shadow-xl border border-neutral-100 py-2 z-[100]">
                                            {navLinks.filter(l => l.href !== "/properties").map((link) => (
                                                <Link key={link.name} href={link.href} onClick={() => setNavMenuOpen(false)} className="block px-4 py-3 text-sm font-medium text-neutral-700 hover:bg-neutral-50">
                                                    {link.name}
                                                </Link>
                                            ))}
                                            <div className="border-t border-neutral-100 my-2" />
                                            <Link href="/login" onClick={() => setNavMenuOpen(false)} className="block px-4 py-3 text-sm font-medium text-neutral-700 hover:bg-neutral-50">Sign In</Link>
                                            <Link href="/host/onboarding" onClick={() => setNavMenuOpen(false)} className="block px-4 py-3 text-sm font-semibold text-[#FF385C] hover:bg-red-50">Become a Host</Link>
                                        </div>
                                    )}
                                </div>
                            ) : (
                                <div className="flex items-center gap-4">
                                    <Link href="/login" className="text-sm font-medium text-neutral-600 hover:text-[#FF385C] transition-colors font-inter">Sign In</Link>
                                    <Link href="/host/onboarding">
                                        <Button className="bg-[#FF385C] text-white hover:bg-[#FF385C]/90 px-5 h-10 text-sm rounded-full font-bold shadow-lg shadow-red-200 font-inter">Become a Host</Button>
                                    </Link>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </nav>

            {/* MOBILE SEARCH MODAL */}
            {mobileSearchOpen && (
                <div className="fixed inset-0 z-[60] bg-white lg:hidden overflow-y-auto">
                    <div className="sticky top-0 bg-white border-b border-neutral-100 px-4 py-3 flex items-center gap-4">
                        <button onClick={() => setMobileSearchOpen(false)} className="p-2 -ml-2 rounded-full hover:bg-neutral-100 transition-colors">
                            <ChevronLeft className="w-6 h-6 text-neutral-700" />
                        </button>
                        <span className="text-lg font-bold text-neutral-900">Search</span>
                    </div>
                    <div className="p-5 space-y-6">
                        <div>
                            <label className="text-sm font-bold text-neutral-900 block mb-3">Where to?</label>
                            <div className="relative">
                                <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#FF385C]" />
                                <input type="text" placeholder="Search destinations" className="w-full bg-neutral-50 border border-neutral-200 rounded-2xl pl-12 pr-4 py-4 text-base focus:outline-none focus:border-[#FF385C]" />
                            </div>
                            <div className="mt-4 space-y-2">
                                {SUGGESTED_DESTINATIONS.map((dest) => {
                                    const Icon = dest.icon;
                                    return (
                                        <button key={dest.id} className="w-full flex items-center gap-4 p-3 rounded-2xl bg-neutral-50 hover:bg-neutral-100 transition-colors text-left">
                                            <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center", dest.color)}>
                                                <Icon className="w-5 h-5 text-neutral-700" />
                                            </div>
                                            <div>
                                                <p className="font-semibold text-neutral-900">{dest.name}</p>
                                                <p className="text-sm text-neutral-500">{dest.subtitle}</p>
                                            </div>
                                        </button>
                                    );
                                })}
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="text-sm font-bold text-neutral-900 block mb-3">When</label>
                                <button className="w-full bg-neutral-50 border border-neutral-200 rounded-2xl px-4 py-4 text-left"><p className="text-neutral-700 font-medium">Any weekend</p></button>
                            </div>
                            <div>
                                <label className="text-sm font-bold text-neutral-900 block mb-3">Guests</label>
                                <button className="w-full bg-neutral-50 border border-neutral-200 rounded-2xl px-4 py-4 text-left"><p className="text-neutral-700 font-medium">Add guests</p></button>
                            </div>
                        </div>
                        <div>
                            <label className="text-sm font-bold text-neutral-900 block mb-3 flex items-center gap-2"><SlidersHorizontal className="w-4 h-4" />Filters</label>
                            <div className="flex flex-wrap gap-2">
                                {FILTERS.map((filter) => (
                                    <button key={filter.id} onClick={() => setActiveFilter(filter.id)} className={cn("px-5 py-3 rounded-full text-sm font-semibold transition-all", activeFilter === filter.id ? "bg-neutral-900 text-white" : "bg-neutral-100 text-neutral-700")}>{filter.label}</button>
                                ))}
                            </div>
                        </div>
                    </div>
                    <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-neutral-100">
                        <Button onClick={() => setMobileSearchOpen(false)} className="w-full bg-gradient-to-r from-[#FF385C] to-[#E31C5F] text-white h-14 rounded-2xl font-bold text-base shadow-lg"><Search className="w-5 h-5 mr-2" /> Search Properties</Button>
                    </div>
                </div>
            )}

            {/* MOBILE MENU */}
            {mobileMenuOpen && (
                <div className="fixed inset-0 z-[60] bg-white lg:hidden overflow-y-auto">
                    <div className="sticky top-0 bg-white border-b border-neutral-100 px-4 py-3 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <button onClick={() => setMobileMenuOpen(false)} className="p-2 -ml-2 rounded-full hover:bg-neutral-100 transition-colors"><ChevronLeft className="w-6 h-6 text-neutral-700" /></button>
                            <span className="text-lg font-bold text-neutral-900">Menu</span>
                        </div>
                        <button onClick={() => setMobileMenuOpen(false)} className="p-2 rounded-full hover:bg-neutral-100 transition-colors"><X className="w-5 h-5 text-neutral-500" /></button>
                    </div>
                    <div className="p-5">
                        <div className="flex items-center gap-4 p-4 bg-neutral-50 rounded-2xl mb-6">
                            <div className="w-14 h-14 rounded-full bg-neutral-800 flex items-center justify-center"><span className="text-xl font-bold text-white">G</span></div>
                            <div><p className="font-bold text-neutral-900">Guest</p><p className="text-sm text-neutral-500">Sign in for the best experience</p></div>
                        </div>
                        <div className="space-y-1 mb-6">
                            {navLinks.map(link => {
                                const Icon = link.icon;
                                return (
                                    <Link key={link.name} href={link.href} className="flex items-center gap-4 p-4 rounded-2xl hover:bg-neutral-50 transition-colors" onClick={() => setMobileMenuOpen(false)}>
                                        <div className="w-10 h-10 rounded-xl bg-neutral-100 flex items-center justify-center"><Icon className="w-5 h-5 text-neutral-700" /></div>
                                        <span className="text-base font-semibold text-neutral-800">{link.name}</span>
                                    </Link>
                                );
                            })}
                        </div>
                        <div className="h-px bg-neutral-100 my-4" />
                        <div className="space-y-1 mb-6">
                            <Link href="/favorites" className="flex items-center gap-4 p-4 rounded-2xl hover:bg-neutral-50 transition-colors" onClick={() => setMobileMenuOpen(false)}>
                                <div className="w-10 h-10 rounded-xl bg-red-50 flex items-center justify-center"><Heart className="w-5 h-5 text-[#FF385C]" /></div>
                                <span className="text-base font-semibold text-neutral-800">Saved Properties</span>
                            </Link>
                            <Link href="/profile" className="flex items-center gap-4 p-4 rounded-2xl hover:bg-neutral-50 transition-colors" onClick={() => setMobileMenuOpen(false)}>
                                <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center"><User className="w-5 h-5 text-blue-600" /></div>
                                <span className="text-base font-semibold text-neutral-800">My Profile</span>
                            </Link>
                        </div>
                        <div className="space-y-3 pt-4">
                            <Link href="/login" onClick={() => setMobileMenuOpen(false)} className="block"><Button variant="outline" className="w-full h-14 rounded-2xl text-base font-bold border-2 border-neutral-200">Log in</Button></Link>
                            <Link href="/host/onboarding" onClick={() => setMobileMenuOpen(false)} className="block"><Button className="w-full h-14 rounded-2xl bg-gradient-to-r from-[#FF385C] to-[#E31C5F] text-white text-base font-bold shadow-lg">Become a Host</Button></Link>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
