"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Button } from "./ui/button";
import { cn } from "@/lib/utils";
import { FARMHOUSES } from "@/data/farmhouses";
import { FILTERS } from "@/lib/listing";
import { Menu, MapPin, Search, X, Home, Heart, HelpCircle, Luggage, ShieldCheck } from "lucide-react";

// Built from live listings so every suggestion returns results.
const DESTINATIONS = [...new Set(FARMHOUSES.map((f) => f.location))];

const NAV_LINKS = [
    { name: "View Properties", href: "/properties", icon: Home },
    { name: "How it works", href: "/#how-it-works", icon: ShieldCheck },
    { name: "FAQ", href: "/#faq", icon: HelpCircle },
];

const ACCOUNT_LINKS = [
    { name: "Saved Properties", href: "/favorites", icon: Heart },
    { name: "My Trips", href: "/trips", icon: Luggage },
];

const matchDestinations = (query: string) => {
    const q = query.trim().toLowerCase();
    return DESTINATIONS.filter((d) => d.toLowerCase().includes(q));
};

const PRIMARY_BUTTON = "bg-[#FF385C] hover:bg-[#E31C5F] text-white font-bold";

type Overlay = "menu" | "search" | null;

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileNavHidden, setMobileNavHidden] = useState(false);
    const [overlay, setOverlay] = useState<Overlay>(null);
    const [navMenuOpen, setNavMenuOpen] = useState(false);
    const [whereOpen, setWhereOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    const [activeFilter, setActiveFilter] = useState("all");
    const pathname = usePathname();
    const router = useRouter();
    const isPropertiesPage = pathname === "/properties";
    const whereRef = useRef<HTMLDivElement>(null);
    const navMenuRef = useRef<HTMLDivElement>(null);
    const lastScrollY = useRef(0);

    useEffect(() => {
        const handleScroll = () => {
            const y = window.scrollY;
            setScrolled(y > 50);
            // Mobile only: hide on scroll down, show on scroll up
            if (y > lastScrollY.current + 5 && y > 20) setMobileNavHidden(true);
            else if (y < lastScrollY.current - 5) setMobileNavHidden(false);
            lastScrollY.current = y;
        };
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            if (!whereRef.current?.contains(e.target as Node)) setWhereOpen(false);
            if (!navMenuRef.current?.contains(e.target as Node)) setNavMenuOpen(false);
        };
        const handleEscape = (e: KeyboardEvent) => {
            if (e.key !== "Escape") return;
            setWhereOpen(false);
            setNavMenuOpen(false);
            setOverlay(null);
        };
        document.addEventListener("mousedown", handleClickOutside);
        document.addEventListener("keydown", handleEscape);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
            document.removeEventListener("keydown", handleEscape);
        };
    }, []);

    useEffect(() => {
        if (!overlay) return;
        const previous = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        return () => {
            document.body.style.overflow = previous;
        };
    }, [overlay]);

    const closeAll = () => {
        setOverlay(null);
        setNavMenuOpen(false);
        setWhereOpen(false);
    };

    const currentParams = () => new URLSearchParams(isPropertiesPage ? window.location.search : "");

    const goToResults = (query: string, filter: string) => {
        const params = new URLSearchParams();
        if (query.trim()) params.set("q", query.trim());
        if (filter !== "all") params.set("filter", filter);
        const qs = params.toString();
        setSearchQuery(query);
        closeAll();
        router.push(qs ? `/properties?${qs}` : "/properties");
    };

    // Desktop search keeps whichever filter chip is active on the page.
    const searchDesktop = (query: string) => goToResults(query, currentParams().get("filter") ?? "all");

    const openMobileSearch = () => {
        const params = currentParams();
        setSearchQuery(params.get("q") ?? "");
        setActiveFilter(params.get("filter") ?? "all");
        setOverlay("search");
    };

    const suggestions = matchDestinations(searchQuery);

    return (
        <>
            {/* MOBILE NAVBAR */}
            <nav
                aria-label="Main"
                className={cn(
                    "lg:hidden fixed left-4 right-4 z-50 transition-all duration-300",
                    mobileNavHidden ? "-top-24 opacity-0 invisible" : "top-4 opacity-100"
                )}
            >
                <div className={cn(
                    "flex items-center justify-between rounded-full px-3 py-1 backdrop-blur-md border",
                    scrolled ? "bg-white/95 shadow-lg border-neutral-100" : "bg-[#F5F5F5]/95 shadow-sm border-transparent"
                )}>
                    <Link href="/" aria-label="Basera Stays home" className="flex items-center gap-1 shrink-0">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src="/logo red.png" alt="" className="h-[72px] w-auto object-contain -ml-4 -my-4" />
                        <span className="text-lg font-bold tracking-tight text-black font-nunito -ml-4">baserastays</span>
                    </Link>
                    <div className="flex items-center gap-2">
                        {isPropertiesPage && (
                            <button
                                type="button"
                                aria-label="Search properties"
                                aria-expanded={overlay === "search"}
                                onClick={openMobileSearch}
                                className="w-11 h-11 flex items-center justify-center bg-white rounded-full shadow-sm border border-neutral-200"
                            >
                                <Search className="w-5 h-5 text-neutral-700" />
                            </button>
                        )}
                        <button
                            type="button"
                            aria-label="Open menu"
                            aria-expanded={overlay === "menu"}
                            onClick={() => setOverlay("menu")}
                            className="w-11 h-11 flex items-center justify-center rounded-full border border-neutral-200 bg-white shadow-sm"
                        >
                            <Menu className="w-5 h-5 text-neutral-700" />
                        </button>
                    </div>
                </div>
            </nav>

            {/* DESKTOP NAVBAR */}
            <nav aria-label="Main" className={cn("hidden lg:block fixed left-0 right-0 z-50", isPropertiesPage ? "top-0" : "top-4")}>
                <div className={cn("mx-auto", isPropertiesPage ? "max-w-full" : "max-w-5xl px-4")}>
                    <div className={cn(
                        "flex items-center justify-between backdrop-blur-md border",
                        isPropertiesPage
                            ? "bg-white border-transparent border-b-neutral-100 shadow-sm px-6 py-2"
                            : cn(
                                "rounded-full px-6 py-2",
                                scrolled ? "bg-white/95 shadow-lg border-neutral-100" : "bg-[#F5F5F5]/95 shadow-sm border-transparent"
                            )
                    )}>
                        <Link href="/" aria-label="Basera Stays home" className="flex items-center gap-2 shrink-0">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src="/logo red.png" alt="" className="h-16 -ml-5 -mr-4 w-auto object-contain" />
                            <span className="text-lg font-bold tracking-tight text-black font-nunito">baserastays</span>
                        </Link>

                        <div className="flex-1 flex justify-center mx-6">
                            {isPropertiesPage ? (
                                <form
                                    role="search"
                                    onSubmit={(e) => {
                                        e.preventDefault();
                                        searchDesktop(searchQuery);
                                    }}
                                    className="bg-white rounded-full border border-neutral-300 shadow-sm flex items-center max-w-xl w-full hover:shadow-md focus-within:border-neutral-900 transition-shadow"
                                >
                                    <div
                                        ref={whereRef}
                                        className="relative flex-1"
                                        onBlur={(e) => {
                                            if (!e.currentTarget.contains(e.relatedTarget)) setWhereOpen(false);
                                        }}
                                    >
                                        <label htmlFor="nav-where" className="block px-6 py-2 cursor-text">
                                            <span className="text-xs font-semibold text-neutral-800 block">Where</span>
                                            <input
                                                id="nav-where"
                                                type="text"
                                                autoComplete="off"
                                                value={searchQuery}
                                                onChange={(e) => {
                                                    setSearchQuery(e.target.value);
                                                    setWhereOpen(true);
                                                }}
                                                onFocus={() => setWhereOpen(true)}
                                                placeholder="Search destinations"
                                                className="bg-transparent text-neutral-900 text-sm focus:outline-none w-full placeholder:text-neutral-500"
                                            />
                                        </label>
                                        {whereOpen && suggestions.length > 0 && (
                                            <div className="absolute top-full left-0 mt-3 w-[360px] bg-white rounded-2xl shadow-xl border border-neutral-200 p-3">
                                                <p className="text-xs font-semibold text-neutral-500 mb-1 px-3 pt-1">Destinations</p>
                                                {suggestions.map((name) => (
                                                    <button
                                                        key={name}
                                                        type="button"
                                                        onClick={() => searchDesktop(name)}
                                                        className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-neutral-50 transition-colors text-left text-sm font-medium text-neutral-900"
                                                    >
                                                        <MapPin className="w-4 h-4 text-[#FF385C]" />
                                                        {name}
                                                    </button>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                    <Button type="submit" className={cn(PRIMARY_BUTTON, "rounded-full h-11 px-5 mr-1.5 gap-2")}>
                                        <Search className="w-4 h-4" />
                                        Search
                                    </Button>
                                </form>
                            ) : (
                                <div className="flex items-center gap-6">
                                    {NAV_LINKS.map((link) => (
                                        <Link key={link.name} href={link.href} className="text-sm font-medium text-neutral-700 hover:text-[#FF385C] transition-colors">
                                            {link.name}
                                        </Link>
                                    ))}
                                </div>
                            )}
                        </div>

                        <div className="flex items-center gap-4">
                            {!isPropertiesPage && (
                                <>
                                    <Link href="/login" className="text-sm font-medium text-neutral-700 hover:text-[#FF385C] transition-colors">Sign in</Link>
                                    <Button asChild className={cn(PRIMARY_BUTTON, "px-5 h-10 rounded-full")}>
                                        <Link href="/host/onboarding">Become a Host</Link>
                                    </Button>
                                </>
                            )}
                            <div ref={navMenuRef} className="relative">
                                <button
                                    type="button"
                                    aria-label="Account menu"
                                    aria-expanded={navMenuOpen}
                                    onClick={() => setNavMenuOpen(!navMenuOpen)}
                                    className="w-10 h-10 flex items-center justify-center rounded-full border border-neutral-200 bg-white hover:shadow-md transition-shadow"
                                >
                                    <Menu className="w-5 h-5 text-neutral-700" />
                                </button>
                                {navMenuOpen && (
                                    <div className="absolute right-0 top-full mt-3 w-56 bg-white rounded-2xl shadow-xl border border-neutral-100 py-2">
                                        {[...ACCOUNT_LINKS, ...(isPropertiesPage ? NAV_LINKS.slice(1) : [])].map((link) => (
                                            <Link key={link.name} href={link.href} onClick={closeAll} className="block px-4 py-3 text-sm font-medium text-neutral-700 hover:bg-neutral-50">
                                                {link.name}
                                            </Link>
                                        ))}
                                        {isPropertiesPage && (
                                            <>
                                                <div className="border-t border-neutral-100 my-2" />
                                                <Link href="/login" onClick={closeAll} className="block px-4 py-3 text-sm font-medium text-neutral-700 hover:bg-neutral-50">Sign in</Link>
                                                <Link href="/host/onboarding" onClick={closeAll} className="block px-4 py-3 text-sm font-semibold text-[#E31C5F] hover:bg-red-50">Become a Host</Link>
                                            </>
                                        )}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </nav>

            {/* MOBILE SEARCH */}
            {overlay === "search" && (
                <div role="dialog" aria-modal="true" aria-label="Search properties" className="fixed inset-0 z-[60] bg-white lg:hidden">
                    <form
                        role="search"
                        onSubmit={(e) => {
                            e.preventDefault();
                            goToResults(searchQuery, activeFilter);
                        }}
                        className="h-full flex flex-col"
                    >
                        <OverlayHeader title="Search" onClose={closeAll} />
                        <div className="flex-1 overflow-y-auto p-5 space-y-8">
                            <div>
                                <label htmlFor="mobile-where" className="text-sm font-bold text-neutral-900 block mb-3">Where to?</label>
                                <div className="relative">
                                    <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#FF385C]" />
                                    <input
                                        id="mobile-where"
                                        type="text"
                                        autoComplete="off"
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                        placeholder="Search destinations"
                                        className="w-full bg-neutral-50 border border-neutral-200 rounded-2xl pl-12 pr-4 py-4 text-[16px] text-neutral-900 placeholder:text-neutral-500 focus:outline-none focus:border-[#FF385C]"
                                    />
                                </div>
                                <div className="mt-3">
                                    {suggestions.map((name) => (
                                        <button
                                            key={name}
                                            type="button"
                                            onClick={() => goToResults(name, activeFilter)}
                                            className="w-full flex items-center gap-3 px-3 py-3.5 rounded-xl hover:bg-neutral-50 text-left font-medium text-neutral-900"
                                        >
                                            <MapPin className="w-4 h-4 text-neutral-500" />
                                            {name}
                                        </button>
                                    ))}
                                </div>
                            </div>
                            <fieldset>
                                <legend className="text-sm font-bold text-neutral-900 mb-3">Filters</legend>
                                <div className="flex flex-wrap gap-2">
                                    {FILTERS.map((filter) => (
                                        <button
                                            key={filter.id}
                                            type="button"
                                            aria-pressed={activeFilter === filter.id}
                                            onClick={() => setActiveFilter(filter.id)}
                                            className={cn(
                                                "px-5 py-3 rounded-full text-sm font-semibold transition-colors",
                                                activeFilter === filter.id ? "bg-neutral-900 text-white" : "bg-neutral-100 text-neutral-700"
                                            )}
                                        >
                                            {filter.label}
                                        </button>
                                    ))}
                                </div>
                            </fieldset>
                        </div>
                        <div className="p-4 bg-white border-t border-neutral-100">
                            <Button type="submit" className={cn(PRIMARY_BUTTON, "w-full h-14 rounded-full text-base gap-2")}>
                                <Search className="w-5 h-5" /> Search properties
                            </Button>
                        </div>
                    </form>
                </div>
            )}

            {/* MOBILE MENU */}
            {overlay === "menu" && (
                <div role="dialog" aria-modal="true" aria-label="Menu" className="fixed inset-0 z-[60] bg-white lg:hidden flex flex-col">
                    <OverlayHeader title="Menu" onClose={closeAll} />
                    <div className="flex-1 overflow-y-auto p-5">
                        {[NAV_LINKS, ACCOUNT_LINKS].map((links, i) => (
                            <div key={i} className={cn(i > 0 && "border-t border-neutral-100 mt-3 pt-3")}>
                                {links.map(({ name, href, icon: Icon }) => (
                                    <Link key={name} href={href} onClick={closeAll} className="flex items-center gap-4 p-3 rounded-2xl hover:bg-neutral-50 transition-colors">
                                        <span className="w-10 h-10 rounded-xl bg-neutral-100 flex items-center justify-center">
                                            <Icon className="w-5 h-5 text-neutral-700" />
                                        </span>
                                        <span className="text-base font-semibold text-neutral-800">{name}</span>
                                    </Link>
                                ))}
                            </div>
                        ))}
                        <div className="space-y-3 pt-6">
                            <Button asChild variant="outline" className="w-full h-14 rounded-full text-base font-bold border-neutral-300 bg-white text-neutral-900">
                                <Link href="/login" onClick={closeAll}>Sign in</Link>
                            </Button>
                            <Button asChild className={cn(PRIMARY_BUTTON, "w-full h-14 rounded-full text-base")}>
                                <Link href="/host/onboarding" onClick={closeAll}>Become a Host</Link>
                            </Button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}

const OverlayHeader = ({ title, onClose }: { title: string; onClose: () => void }) => (
    <div className="border-b border-neutral-100 px-5 py-3 flex items-center justify-between">
        <span className="text-lg font-bold text-neutral-900">{title}</span>
        <button
            type="button"
            autoFocus
            aria-label={`Close ${title.toLowerCase()}`}
            onClick={onClose}
            className="w-11 h-11 -mr-2 flex items-center justify-center rounded-full hover:bg-neutral-100 transition-colors"
        >
            <X className="w-5 h-5 text-neutral-700" />
        </button>
    </div>
);
