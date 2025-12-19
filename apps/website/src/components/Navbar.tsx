"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "./ui/button";
import { cn } from "@/lib/utils";
import { Menu, X, User, LogOut, Heart, Briefcase, LayoutDashboard, HelpCircle } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [profileOpen, setProfileOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 80);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <>
            <motion.nav
                initial={{ y: -100 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.5 }}
                className={cn(
                    "fixed top-0 left-0 right-0 z-70 transition-all duration-300 h-20 flex items-center",
                    scrolled ? "bg-white shadow-md" : "bg-transparent backdrop-blur-sm"
                )}
            >
                <div className="container mx-auto px-6 lg:px-8 flex items-center justify-between h-full">
                    {/* Logo Section */}
                    <Link href="/" className="flex items-center shrink-0 gap-2">
                        <img
                            src="/logo red.png"
                            alt="Basera Stays"
                            className="h-18 w-auto -mr-4"
                        />
                        <span className={cn(
                            "text-neutral-900 text-xl font-bold -mr-2 tracking-tighter"
                        )}>
                            BaseraStays
                        </span>
                    </Link>

                    {/* Desktop Nav Links - Simplified */}
                    <div className="hidden lg:flex items-center gap-6 ml-auto mr-8">
                        <Link
                            href="/favorites"
                            className={cn(
                                "flex items-center gap-2 text-base font-medium transition-colors duration-200 hover:text-primary px-3 py-2 rounded-xl hover:bg-neutral-50",
                                scrolled ? "text-neutral-700" : "text-neutral-800"
                            )}
                        >
                            <Heart className="w-4 h-4" />
                            Saved
                        </Link>
                        <Link
                            href="/trips"
                            className={cn(
                                "flex items-center gap-2 text-base font-medium transition-colors duration-200 hover:text-primary px-3 py-2 rounded-xl hover:bg-neutral-50",
                                scrolled ? "text-neutral-700" : "text-neutral-800"
                            )}
                        >
                            <Briefcase className="w-4 h-4" />
                            My Trips
                        </Link>
                        <Link
                            href="#faq"
                            className={cn(
                                "flex items-center gap-2 text-base font-medium transition-colors duration-200 hover:text-primary px-3 py-2 rounded-xl hover:bg-neutral-50",
                                scrolled ? "text-neutral-700" : "text-neutral-800"
                            )}
                        >
                            <HelpCircle className="w-4 h-4" />
                            FAQ
                        </Link>
                    </div>

                    {/* Desktop CTA & Profile */}
                    <div className="hidden lg:flex items-center gap-4">

                        {/* Login Button */}
                        <Link href="/login">
                            <Button className="bg-primary text-white px-6 py-2.5 text-base rounded-xl font-bold shadow-md hover:shadow-lg hover:bg-primary/90 transition-all duration-200">
                                Log in
                            </Button>
                        </Link>

                        {/* Profile Dropdown */}
                        <div className="relative">
                            <button
                                onClick={() => setProfileOpen(!profileOpen)}
                                className="w-11 h-11 rounded-full bg-white border border-neutral-200 shadow-sm flex items-center justify-center hover:shadow-md transition-all text-neutral-600 hover:text-primary focus:outline-none"
                            >
                                <User className="w-5 h-5" />
                            </button>

                            <AnimatePresence>
                                {profileOpen && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                        animate={{ opacity: 1, y: 0, scale: 1 }}
                                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                        transition={{ duration: 0.2 }}
                                        className="absolute right-0 top-14 w-56 bg-white rounded-2xl shadow-xl border border-neutral-100 overflow-hidden py-2"
                                    >
                                        <div className="px-4 py-3 border-b border-neutral-100">
                                            <p className="text-sm font-bold text-neutral-900">Welcome User</p>
                                            <p className="text-xs text-neutral-500">user@example.com</p>
                                        </div>

                                        <div className="py-1">
                                            <Link href="/favorites" onClick={() => setProfileOpen(false)}>
                                                <button className="w-full px-4 py-2.5 text-left text-sm font-medium text-neutral-700 hover:bg-neutral-50 flex items-center gap-3 transition-colors">
                                                    <Heart className="w-4 h-4 text-neutral-500" /> Saved Properties
                                                </button>
                                            </Link>
                                            <Link href="/trips" onClick={() => setProfileOpen(false)}>
                                                <button className="w-full px-4 py-2.5 text-left text-sm font-medium text-neutral-700 hover:bg-neutral-50 flex items-center gap-3 transition-colors">
                                                    <Briefcase className="w-4 h-4 text-neutral-500" /> My Trips
                                                </button>
                                            </Link>
                                        </div>

                                        <div className="h-px bg-neutral-100 my-1" />

                                        <div className="py-1">
                                            <Link href="/host/dashboard" onClick={() => setProfileOpen(false)}>
                                                <button className="w-full px-4 py-2.5 text-left text-sm font-bold text-neutral-900 hover:bg-neutral-50 flex items-center gap-3 transition-colors">
                                                    <LayoutDashboard className="w-4 h-4 text-primary" /> Host Dashboard
                                                </button>
                                            </Link>
                                        </div>

                                        <div className="h-px bg-neutral-100 my-1" />

                                        <div className="py-1">
                                            <button className="w-full px-4 py-2.5 text-left text-sm font-medium text-red-600 hover:bg-red-50 flex items-center gap-3 transition-colors">
                                                <LogOut className="w-4 h-4" /> Log out
                                            </button>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    </div>

                    {/* Mobile Toggle */}
                    <button
                        className="lg:hidden z-50 p-2 text-neutral-800"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    >
                        {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
                    </button>
                </div>
            </motion.nav>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, x: "100%" }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: "100%" }}
                        transition={{ type: "spring", damping: 25, stiffness: 200 }}
                        className="fixed inset-0 z-40 bg-white pt-24 px-8 lg:hidden"
                    >
                        <div className="flex flex-col space-y-6">
                            <Link
                                href="/favorites"
                                className="flex items-center gap-3 text-xl font-bold text-neutral-800 hover:text-primary"
                                onClick={() => setMobileMenuOpen(false)}
                            >
                                <Heart className="w-5 h-5" /> Saved Properties
                            </Link>
                            <Link
                                href="/trips"
                                className="flex items-center gap-3 text-xl font-bold text-neutral-800 hover:text-primary"
                                onClick={() => setMobileMenuOpen(false)}
                            >
                                <Briefcase className="w-5 h-5" /> My Trips
                            </Link>
                            <Link
                                href="#faq"
                                className="flex items-center gap-3 text-xl font-bold text-neutral-800 hover:text-primary"
                                onClick={() => setMobileMenuOpen(false)}
                            >
                                <HelpCircle className="w-5 h-5" /> FAQ
                            </Link>
                            <div className="pt-4 space-y-3">
                                <Link href="/login" onClick={() => setMobileMenuOpen(false)}>
                                    <Button className="w-full bg-primary text-white h-14 text-lg rounded-xl">
                                        Log in
                                    </Button>
                                </Link>
                                <Link href="/host/dashboard" onClick={() => setMobileMenuOpen(false)}>
                                    <Button variant="outline" className="w-full h-14 text-lg rounded-xl">
                                        Host Dashboard
                                    </Button>
                                </Link>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default Navbar;
