"use client";

import React, { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import { ArrowLeft, ShieldCheck, CheckCircle, Info } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const VISIT_FEE_CLASSIC = 1999;
const VISIT_FEE_PREMIUM = 2999;

// Mock - in real app this would come from user's property data
const PROPERTY_CATEGORY: "classic" | "premium" = "classic";

export default function VerifyPropertyPage() {
    const [isLoading, setIsLoading] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);

    const fee = PROPERTY_CATEGORY === "classic" ? VISIT_FEE_CLASSIC : VISIT_FEE_PREMIUM;
    const categoryName = PROPERTY_CATEGORY === "classic" ? "Classic Property" : "Premium Property";

    const handleBookVisit = () => {
        setIsLoading(true);
        setTimeout(() => {
            setIsLoading(false);
            setShowSuccess(true);
        }, 2000);
    };

    return (
        <main className="min-h-screen bg-white font-inter">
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
                            <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
                                <CheckCircle className="w-10 h-10 text-green-600" />
                            </div>
                            <h2 className="text-2xl font-bold text-neutral-900 mb-2">Visit Booked!</h2>
                            <p className="text-neutral-600 mb-6">
                                Our executive will contact you shortly to schedule the inspection.
                            </p>
                            <Link
                                href="/host/dashboard"
                                className="inline-block bg-neutral-900 text-white px-8 py-3 rounded-xl font-bold hover:bg-neutral-800 transition-colors"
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
                    <h1 className="text-2xl font-bold text-neutral-900">Verify Your Property</h1>
                </div>

                {/* Hero */}
                <div className="text-center py-8 mb-8">
                    <div className="w-24 h-24 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
                        <ShieldCheck className="w-12 h-12 text-green-600" />
                    </div>
                    <h2 className="text-3xl font-bold text-neutral-900 mb-3">Get the Verified Badge</h2>
                    <p className="text-neutral-600 text-lg max-w-lg mx-auto">
                        Earn trust and get up to 3x more bookings with a verified badge on your listing.
                    </p>
                </div>

                {/* How it Works */}
                <div className="mb-10">
                    <h3 className="text-xl font-bold text-neutral-900 mb-6">How it works</h3>
                    <div className="bg-neutral-50 rounded-2xl p-6 space-y-5">
                        {[
                            "Book a verification visit.",
                            "Our executive visits your property to inspect amenities.",
                            "Get verified status within 4-5 business days."
                        ].map((step, idx) => (
                            <div key={idx} className="flex items-center gap-4">
                                <div className="w-8 h-8 rounded-full bg-neutral-900 text-white flex items-center justify-center font-bold text-sm flex-shrink-0">
                                    {idx + 1}
                                </div>
                                <p className="text-neutral-700">{step}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Verification Fee */}
                <div className="mb-10">
                    <h3 className="text-xl font-bold text-neutral-900 mb-4">Verification Fee</h3>

                    {/* Info Note */}
                    <div className="flex items-start gap-3 bg-blue-50 rounded-xl p-4 mb-4">
                        <Info className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                        <p className="text-blue-800 text-sm">
                            Price is automatically decided based on your property category (<strong>{categoryName}</strong>).
                        </p>
                    </div>

                    {/* Plan Card */}
                    <div className="bg-green-50 border-2 border-green-500 rounded-2xl p-6 relative">
                        <CheckCircle className="absolute top-4 right-4 w-6 h-6 text-green-600" />
                        <h4 className="text-xl font-bold text-neutral-900 mb-1">{categoryName}</h4>
                        <p className="text-2xl font-bold text-green-600 mb-2">₹{fee}</p>
                        <p className="text-neutral-600">
                            {PROPERTY_CATEGORY === "classic"
                                ? "For standard farmhouses and villas."
                                : "For luxury estates and large venues."}
                        </p>
                    </div>

                    <div className="flex items-center gap-3 bg-neutral-100 rounded-xl p-4 mt-4">
                        <ShieldCheck className="w-5 h-5 text-neutral-500" />
                        <p className="text-sm text-neutral-600">One-time non-refundable inspection fee.</p>
                    </div>
                </div>

                {/* CTA */}
                <button
                    onClick={handleBookVisit}
                    disabled={isLoading}
                    className="w-full bg-neutral-900 text-white py-4 rounded-xl font-bold text-lg hover:bg-neutral-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    {isLoading ? "Processing..." : `Pay ₹${fee} & Book Visit`}
                </button>
            </div>
        </main>
    );
}
