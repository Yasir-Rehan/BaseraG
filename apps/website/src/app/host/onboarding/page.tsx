"use client";

import React, { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import { CheckCircle, Upload, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function HostOnboardingPage() {
    const [step, setStep] = useState(1);
    const [isLoading, setIsLoading] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);
    const [agreedToTerms, setAgreedToTerms] = useState(false);

    // Form States
    const [personalInfo, setPersonalInfo] = useState({ name: "", phone: "", bankAccount: "", ifsc: "" });
    const [propertyInfo, setPropertyInfo] = useState({
        name: "",
        description: "",
        location: "",
        rent12: "",
        rent24: "",
        rent36: "",
        rent48: "",
    });

    const handleNext = () => {
        if (step < 3) {
            setStep(step + 1);
        } else {
            handleSubmit();
        }
    };

    const handleBack = () => {
        if (step > 1) {
            setStep(step - 1);
        }
    };

    const handleSubmit = () => {
        if (!agreedToTerms) return;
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
                        className="fixed inset-0 z-50 bg-white flex items-center justify-center"
                    >
                        <motion.div
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ type: "spring", damping: 15 }}
                            className="text-center max-w-md mx-4"
                        >
                            <div className="w-24 h-24 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
                                <CheckCircle className="w-12 h-12 text-green-600" />
                            </div>
                            <h2 className="text-3xl font-bold text-neutral-900 mb-3">Details Submitted!</h2>
                            <p className="text-neutral-600 mb-8">
                                We have received your details for verification. Our team will contact you shortly.
                            </p>
                            <Link
                                href="/host/dashboard"
                                className="inline-block bg-primary text-white px-8 py-4 rounded-xl font-bold hover:bg-primary/90 transition-colors"
                            >
                                Go to Dashboard
                            </Link>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            <div className="container mx-auto px-6 lg:px-8 pt-28 pb-16 max-w-2xl">
                {/* Header */}
                <div className="flex items-center gap-4 mb-8">
                    <Link href="/" className="p-2 rounded-full bg-neutral-100 hover:bg-neutral-200 transition-colors">
                        <X className="w-5 h-5" />
                    </Link>
                    <h1 className="text-2xl font-bold text-neutral-900">Become a Host</h1>
                </div>

                {/* Progress Bar */}
                <div className="mb-8">
                    <div className="h-2 bg-neutral-100 rounded-full overflow-hidden">
                        <motion.div
                            className="h-full bg-primary rounded-full"
                            initial={{ width: "33.3%" }}
                            animate={{ width: `${(step / 3) * 100}%` }}
                            transition={{ duration: 0.3 }}
                        />
                    </div>
                    <p className="text-sm text-neutral-500 mt-2">Step {step} of 3</p>
                </div>

                {/* Step 1: Personal Details */}
                {step === 1 && (
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                    >
                        <h2 className="text-2xl font-bold text-neutral-900 mb-6">Personal Details</h2>
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-semibold text-neutral-700 mb-2">Full Name</label>
                                <input
                                    type="text"
                                    value={personalInfo.name}
                                    onChange={(e) => setPersonalInfo({ ...personalInfo, name: e.target.value })}
                                    className="w-full h-12 px-4 rounded-xl border border-neutral-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                                    placeholder="Enter your full name"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-semibold text-neutral-700 mb-2">Phone Number</label>
                                <input
                                    type="tel"
                                    value={personalInfo.phone}
                                    onChange={(e) => setPersonalInfo({ ...personalInfo, phone: e.target.value })}
                                    className="w-full h-12 px-4 rounded-xl border border-neutral-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                                    placeholder="+91 XXXXX XXXXX"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-semibold text-neutral-700 mb-2">Bank Account Number</label>
                                <input
                                    type="text"
                                    value={personalInfo.bankAccount}
                                    onChange={(e) => setPersonalInfo({ ...personalInfo, bankAccount: e.target.value })}
                                    className="w-full h-12 px-4 rounded-xl border border-neutral-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                                    placeholder="Enter account number"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-semibold text-neutral-700 mb-2">IFSC Code</label>
                                <input
                                    type="text"
                                    value={personalInfo.ifsc}
                                    onChange={(e) => setPersonalInfo({ ...personalInfo, ifsc: e.target.value.toUpperCase() })}
                                    className="w-full h-12 px-4 rounded-xl border border-neutral-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                                    placeholder="e.g., SBIN0001234"
                                />
                            </div>
                        </div>
                    </motion.div>
                )}

                {/* Step 2: Property Details */}
                {step === 2 && (
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                    >
                        <h2 className="text-2xl font-bold text-neutral-900 mb-6">Property Details</h2>
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-semibold text-neutral-700 mb-2">Property Name</label>
                                <input
                                    type="text"
                                    value={propertyInfo.name}
                                    onChange={(e) => setPropertyInfo({ ...propertyInfo, name: e.target.value })}
                                    className="w-full h-12 px-4 rounded-xl border border-neutral-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                                    placeholder="e.g., Sunset Villa"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-semibold text-neutral-700 mb-2">Description</label>
                                <textarea
                                    value={propertyInfo.description}
                                    onChange={(e) => setPropertyInfo({ ...propertyInfo, description: e.target.value })}
                                    rows={3}
                                    className="w-full px-4 py-3 rounded-xl border border-neutral-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all resize-none"
                                    placeholder="Describe your property..."
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-semibold text-neutral-700 mb-2">Location</label>
                                <input
                                    type="text"
                                    value={propertyInfo.location}
                                    onChange={(e) => setPropertyInfo({ ...propertyInfo, location: e.target.value })}
                                    className="w-full h-12 px-4 rounded-xl border border-neutral-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                                    placeholder="e.g., Moinabad, Hyderabad"
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-semibold text-neutral-700 mb-2">12h Price (₹)</label>
                                    <input
                                        type="number"
                                        value={propertyInfo.rent12}
                                        onChange={(e) => setPropertyInfo({ ...propertyInfo, rent12: e.target.value })}
                                        className="w-full h-12 px-4 rounded-xl border border-neutral-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                                        placeholder="15000"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-neutral-700 mb-2">24h Price (₹)</label>
                                    <input
                                        type="number"
                                        value={propertyInfo.rent24}
                                        onChange={(e) => setPropertyInfo({ ...propertyInfo, rent24: e.target.value })}
                                        className="w-full h-12 px-4 rounded-xl border border-neutral-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                                        placeholder="25000"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-neutral-700 mb-2">36h Price (₹)</label>
                                    <input
                                        type="number"
                                        value={propertyInfo.rent36}
                                        onChange={(e) => setPropertyInfo({ ...propertyInfo, rent36: e.target.value })}
                                        className="w-full h-12 px-4 rounded-xl border border-neutral-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                                        placeholder="35000"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-neutral-700 mb-2">48h Price (₹)</label>
                                    <input
                                        type="number"
                                        value={propertyInfo.rent48}
                                        onChange={(e) => setPropertyInfo({ ...propertyInfo, rent48: e.target.value })}
                                        className="w-full h-12 px-4 rounded-xl border border-neutral-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                                        placeholder="45000"
                                    />
                                </div>
                            </div>

                            {/* Upload Images */}
                            <div className="border-2 border-dashed border-neutral-200 rounded-xl p-8 text-center hover:border-primary/50 transition-colors cursor-pointer">
                                <Upload className="w-8 h-8 text-neutral-400 mx-auto mb-3" />
                                <p className="text-neutral-600 font-medium">Upload Property Images</p>
                                <p className="text-sm text-neutral-400">PNG, JPG up to 10MB</p>
                            </div>
                        </div>
                    </motion.div>
                )}

                {/* Step 3: Verification & Terms */}
                {step === 3 && (
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                    >
                        <h2 className="text-2xl font-bold text-neutral-900 mb-6">Verification</h2>
                        <div className="space-y-6">
                            <div>
                                <label className="block text-sm font-semibold text-neutral-700 mb-2">Identity Proof (Aadhaar/Passport)</label>
                                <div className="border-2 border-dashed border-neutral-200 rounded-xl p-6 text-center hover:border-primary/50 transition-colors cursor-pointer">
                                    <Upload className="w-6 h-6 text-neutral-400 mx-auto mb-2" />
                                    <p className="text-sm text-neutral-600">Upload Identity Document</p>
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-semibold text-neutral-700 mb-2">Property Proof (Utility Bill/Tax Receipt)</label>
                                <div className="border-2 border-dashed border-neutral-200 rounded-xl p-6 text-center hover:border-primary/50 transition-colors cursor-pointer">
                                    <Upload className="w-6 h-6 text-neutral-400 mx-auto mb-2" />
                                    <p className="text-sm text-neutral-600">Upload Ownership Proof</p>
                                </div>
                            </div>

                            {/* Commission Info */}
                            <div className="bg-neutral-50 rounded-xl p-5 border border-neutral-100">
                                <h4 className="font-bold text-neutral-900 mb-2">Commission Structure</h4>
                                <p className="text-sm text-neutral-600">
                                    Basera takes a <span className="font-bold text-primary">10% commission</span> on each successful booking.
                                    No monthly fees, no hidden charges.
                                </p>
                            </div>

                            {/* Terms and Conditions Checkbox */}
                            <label className="flex items-start gap-3 cursor-pointer">
                                <input
                                    type="checkbox"
                                    checked={agreedToTerms}
                                    onChange={(e) => setAgreedToTerms(e.target.checked)}
                                    className="w-5 h-5 mt-0.5 rounded border-neutral-300 text-primary focus:ring-primary"
                                />
                                <span className="text-sm text-neutral-700">
                                    I have read and agree to the{" "}
                                    <Link href="/terms" className="text-primary font-semibold hover:underline">
                                        Terms and Conditions
                                    </Link>
                                </span>
                            </label>
                        </div>
                    </motion.div>
                )}

                {/* Footer Buttons */}
                <div className="flex gap-4 mt-10">
                    {step > 1 && (
                        <button
                            onClick={handleBack}
                            className="px-8 py-4 rounded-xl font-bold text-neutral-700 bg-neutral-100 hover:bg-neutral-200 transition-colors"
                        >
                            Back
                        </button>
                    )}
                    <button
                        onClick={handleNext}
                        disabled={isLoading || (step === 3 && !agreedToTerms)}
                        className="flex-1 bg-primary text-white py-4 rounded-xl font-bold text-lg hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {isLoading ? "Submitting..." : step === 3 ? "Submit" : "Next"}
                    </button>
                </div>
            </div>
        </main>
    );
}
