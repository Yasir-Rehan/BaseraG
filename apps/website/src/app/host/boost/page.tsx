"use client";

import React, { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import { ArrowLeft, Rocket, Minus, Plus, CheckCircle, Lock } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const PLAN_CLASSIC = 799;
const PLAN_PREMIUM = 1499;

// Mock - in real app this would come from user's property data
const PROPERTY_CATEGORY: "classic" | "premium" = "classic";

export default function BoostListingPage() {
    const [weeks, setWeeks] = useState(1);
    const [isLoading, setIsLoading] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);

    const planPrice = PROPERTY_CATEGORY === "classic" ? PLAN_CLASSIC : PLAN_PREMIUM;
    const totalCost = planPrice * weeks;

    const handlePay = () => {
        setIsLoading(true);
        setTimeout(() => {
            setIsLoading(false);
            setShowSuccess(true);
        }, 2000);
    };

    return (
        <main className="min-h-screen bg-neutral-50 font-inter">
            <Navbar />

            <AnimatePresence>
                {showSuccess && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 bg-white/95 flex items-center justify-center"
                    >
                        <motion.div
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ type: "spring", damping: 15 }}
                            className="bg-white rounded-3xl p-10 shadow-2xl text-center max-w-md mx-4"
                        >
                            <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                                <Rocket className="w-10 h-10 text-primary" />
                            </div>
                            <h2 className="text-2xl font-bold text-neutral-900 mb-2">Boost Activated!</h2>
                            <p className="text-neutral-600 mb-6">
                                Your property will now appear in top results for {weeks} week{weeks > 1 ? "s" : ""}.
                            </p>
                            <Link
                                href="/host/dashboard"
                                className="inline-block bg-primary text-white px-8 py-3 rounded-xl font-bold hover:bg-primary/90 transition-colors"
                            >
                                Back to Dashboard
                            </Link>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            <div className="container mx-auto px-6 lg:px-8 pt-28 pb-16 max-w-3xl">
                {/* Header */}
                <div className="flex items-center gap-4 mb-8">
                    <Link href="/host/dashboard" className="p-2 rounded-full bg-neutral-100 hover:bg-neutral-200 transition-colors">
                        <ArrowLeft className="w-5 h-5" />
                    </Link>
                    <h1 className="text-2xl font-bold text-neutral-900">Boost Your Listing</h1>
                </div>

                <p className="text-neutral-600 text-lg mb-8">
                    Get more visibility and bookings by boosting your property to the top of search results.
                </p>

                {/* Plan Display */}
                <div className="mb-8">
                    <h3 className="text-lg font-bold text-neutral-900 mb-4">Your Boost Plan</h3>
                    <div className="bg-primary/5 border-2 border-primary rounded-2xl p-6 relative">
                        <Lock className="absolute top-4 right-4 w-5 h-5 text-primary" />
                        <div className="flex justify-between items-center mb-4">
                            <h4 className="text-xl font-bold text-neutral-900">
                                {PROPERTY_CATEGORY === "classic" ? "Classic Boost" : "Premium Boost"}
                            </h4>
                            <span className="text-xl font-bold text-primary">₹{planPrice}/wk</span>
                        </div>
                        <ul className="space-y-2 text-neutral-600">
                            <li className="flex items-center gap-2">
                                <CheckCircle className="w-4 h-4 text-green-500" />
                                Top placement in search results
                            </li>
                            <li className="flex items-center gap-2">
                                <CheckCircle className="w-4 h-4 text-green-500" />
                                "Featured" badge on listing
                            </li>
                            {PROPERTY_CATEGORY === "premium" && (
                                <li className="flex items-center gap-2">
                                    <CheckCircle className="w-4 h-4 text-green-500" />
                                    Social media shoutout included
                                </li>
                            )}
                        </ul>
                    </div>
                    <p className="text-sm text-neutral-500 mt-3 italic">
                        *Price determined by your property category ({PROPERTY_CATEGORY === "classic" ? "Standard" : "Luxury"}).
                    </p>
                </div>

                {/* Duration Selector */}
                <div className="mb-8">
                    <h3 className="text-lg font-bold text-neutral-900 mb-4">Duration (Weeks)</h3>
                    <div className="bg-white rounded-xl p-6 flex items-center justify-center gap-8 shadow-sm">
                        <button
                            onClick={() => setWeeks(Math.max(1, weeks - 1))}
                            className="w-12 h-12 rounded-full bg-neutral-100 hover:bg-neutral-200 flex items-center justify-center transition-colors"
                        >
                            <Minus className="w-5 h-5" />
                        </button>
                        <span className="text-4xl font-bold text-neutral-900 min-w-[60px] text-center">{weeks}</span>
                        <button
                            onClick={() => setWeeks(weeks + 1)}
                            className="w-12 h-12 rounded-full bg-neutral-100 hover:bg-neutral-200 flex items-center justify-center transition-colors"
                        >
                            <Plus className="w-5 h-5" />
                        </button>
                    </div>
                </div>

                {/* Summary */}
                <div className="bg-white rounded-2xl p-6 shadow-sm mb-8">
                    <div className="flex justify-between text-neutral-600 mb-3">
                        <span>Plan</span>
                        <span className="font-semibold text-neutral-900">{PROPERTY_CATEGORY === "classic" ? "Classic" : "Premium"}</span>
                    </div>
                    <div className="flex justify-between text-neutral-600 mb-3">
                        <span>Duration</span>
                        <span className="font-semibold text-neutral-900">{weeks} Week{weeks > 1 ? "s" : ""}</span>
                    </div>
                    <div className="border-t border-neutral-100 my-4" />
                    <div className="flex justify-between">
                        <span className="text-lg font-bold text-neutral-900">Total Pay</span>
                        <span className="text-2xl font-bold text-primary">₹{totalCost}</span>
                    </div>
                </div>

                {/* CTA */}
                <button
                    onClick={handlePay}
                    disabled={isLoading}
                    className="w-full bg-primary text-white py-4 rounded-xl font-bold text-lg hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    {isLoading ? "Processing..." : `Pay ₹${totalCost} & Boost`}
                </button>
            </div>
        </main>
    );
}
