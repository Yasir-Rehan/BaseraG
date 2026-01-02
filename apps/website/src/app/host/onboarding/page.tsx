"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle, Upload, MoveLeft, ArrowRight, ArrowLeft, Home, User, FileText } from "lucide-react";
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

    const steps = [
        { num: 1, label: "Personal", icon: User },
        { num: 2, label: "Property", icon: Home },
        { num: 3, label: "Verify", icon: FileText },
    ];

    return (
        <main className="min-h-screen bg-white font-inter flex p-4">

            {/* Success Modal */}
            <AnimatePresence>
                {showSuccess && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="fixed inset-0 z-50 bg-gradient-to-br from-[#FF385C] to-[#E31C5F] flex items-center justify-center"
                    >
                        <motion.div
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ type: "spring", damping: 15 }}
                            className="text-center max-w-md mx-4"
                        >
                            <motion.div
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                transition={{ delay: 0.2, type: "spring" }}
                                className="w-24 h-24 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center mx-auto mb-6"
                            >
                                <CheckCircle className="w-12 h-12 text-white" />
                            </motion.div>
                            <h2 className="text-3xl font-bold text-white mb-3">You're In! 🎉</h2>
                            <p className="text-white/80 mb-8">
                                Welcome to the Basera family! Our team will verify your details and contact you within 24 hours.
                            </p>
                            <Link
                                href="/host/dashboard"
                                className="inline-block bg-white text-[#FF385C] px-8 py-4 rounded-full font-bold hover:bg-white/90 transition-colors shadow-xl"
                            >
                                Go to Dashboard
                            </Link>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Left Side: Image (Rounded Rect) */}
            <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="hidden lg:block w-1/2 relative bg-neutral-100 rounded-[2rem] overflow-hidden"
            >
                <img
                    src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&q=80&w=1600"
                    alt="Luxury Farmhouse"
                    className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/30" />
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="absolute bottom-12 left-12 text-white max-w-md"
                >
                    <h2 className="text-4xl font-bold mb-4 leading-tight">Share your space, grow your income.</h2>
                    <p className="text-lg opacity-90">Join hundreds of hosts earning with Basera's verified guest network.</p>
                </motion.div>

                {/* Logo top left */}
                <Link href="/" className="absolute top-8 left-12 block">
                    <img src="/logo white.png" alt="Basera Logo" className="h-14 w-auto object-contain" />
                </Link>
            </motion.div>

            {/* Right Side: Form */}
            <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="w-full lg:w-1/2 flex flex-col justify-center items-center p-6 lg:p-12 relative overflow-y-auto"
            >
                {/* Back Button - Mobile */}
                <Link href="/" className="absolute top-6 left-6 flex items-center gap-2 text-neutral-500 hover:text-neutral-900 transition-colors">
                    <MoveLeft className="w-5 h-5" />
                    <span className="text-sm font-medium">Back</span>
                </Link>

                <div className="w-full max-w-md space-y-6">
                    {/* Header */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-center lg:text-left"
                    >
                        <h1 className="text-3xl font-medium text-neutral-900 tracking-tight hero-heading-force">
                            Become a <span className="text-[#FF385C]">Basera</span> Host
                        </h1>
                        <p className="text-neutral-500 mt-2">List your farmhouse and start hosting verified guests.</p>
                    </motion.div>

                    {/* Step Indicators */}
                    <div className="flex items-center justify-center lg:justify-start gap-3">
                        {steps.map((s, i) => {
                            const Icon = s.icon;
                            const isActive = step === s.num;
                            const isCompleted = step > s.num;
                            return (
                                <React.Fragment key={s.num}>
                                    <motion.div
                                        className={`flex items-center gap-2 px-3 py-2 rounded-full transition-all ${isActive
                                                ? "bg-[#FF385C] text-white shadow-lg shadow-red-200"
                                                : isCompleted
                                                    ? "bg-green-100 text-green-700"
                                                    : "bg-neutral-100 text-neutral-400"
                                            }`}
                                        animate={{ scale: isActive ? 1.05 : 1 }}
                                    >
                                        <Icon className="w-4 h-4" />
                                        <span className="font-semibold text-xs">{s.label}</span>
                                    </motion.div>
                                    {i < steps.length - 1 && (
                                        <div className={`w-8 h-0.5 rounded-full transition-colors ${step > s.num ? "bg-green-400" : "bg-neutral-200"
                                            }`} />
                                    )}
                                </React.Fragment>
                            );
                        })}
                    </div>

                    {/* Form Steps */}
                    <AnimatePresence mode="wait">
                        {/* Step 1: Personal Details */}
                        {step === 1 && (
                            <motion.div
                                key="step1"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="space-y-4"
                            >
                                <div>
                                    <label className="text-sm font-medium text-neutral-700 mb-1.5 block">Full Name</label>
                                    <input
                                        type="text"
                                        value={personalInfo.name}
                                        onChange={(e) => setPersonalInfo({ ...personalInfo, name: e.target.value })}
                                        className="w-full h-12 px-4 rounded-xl border border-neutral-300 focus:outline-none focus:ring-2 focus:ring-[#FF385C]/20 focus:border-[#FF385C] transition-all"
                                        placeholder="Enter your full name"
                                    />
                                </div>
                                <div>
                                    <label className="text-sm font-medium text-neutral-700 mb-1.5 block">Phone Number</label>
                                    <input
                                        type="tel"
                                        value={personalInfo.phone}
                                        onChange={(e) => setPersonalInfo({ ...personalInfo, phone: e.target.value })}
                                        className="w-full h-12 px-4 rounded-xl border border-neutral-300 focus:outline-none focus:ring-2 focus:ring-[#FF385C]/20 focus:border-[#FF385C] transition-all"
                                        placeholder="+91 XXXXX XXXXX"
                                    />
                                </div>
                                <div>
                                    <label className="text-sm font-medium text-neutral-700 mb-1.5 block">Bank Account Number</label>
                                    <input
                                        type="text"
                                        value={personalInfo.bankAccount}
                                        onChange={(e) => setPersonalInfo({ ...personalInfo, bankAccount: e.target.value })}
                                        className="w-full h-12 px-4 rounded-xl border border-neutral-300 focus:outline-none focus:ring-2 focus:ring-[#FF385C]/20 focus:border-[#FF385C] transition-all"
                                        placeholder="Enter account number"
                                    />
                                </div>
                                <div>
                                    <label className="text-sm font-medium text-neutral-700 mb-1.5 block">IFSC Code</label>
                                    <input
                                        type="text"
                                        value={personalInfo.ifsc}
                                        onChange={(e) => setPersonalInfo({ ...personalInfo, ifsc: e.target.value.toUpperCase() })}
                                        className="w-full h-12 px-4 rounded-xl border border-neutral-300 focus:outline-none focus:ring-2 focus:ring-[#FF385C]/20 focus:border-[#FF385C] transition-all"
                                        placeholder="e.g., SBIN0001234"
                                    />
                                </div>
                            </motion.div>
                        )}

                        {/* Step 2: Property Details */}
                        {step === 2 && (
                            <motion.div
                                key="step2"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="space-y-4"
                            >
                                <div className="grid grid-cols-2 gap-3">
                                    <div className="col-span-2 sm:col-span-1">
                                        <label className="text-sm font-medium text-neutral-700 mb-1.5 block">Property Name</label>
                                        <input
                                            type="text"
                                            value={propertyInfo.name}
                                            onChange={(e) => setPropertyInfo({ ...propertyInfo, name: e.target.value })}
                                            className="w-full h-12 px-4 rounded-xl border border-neutral-300 focus:outline-none focus:ring-2 focus:ring-[#FF385C]/20 focus:border-[#FF385C] transition-all"
                                            placeholder="e.g., Sunset Villa"
                                        />
                                    </div>
                                    <div className="col-span-2 sm:col-span-1">
                                        <label className="text-sm font-medium text-neutral-700 mb-1.5 block">Location</label>
                                        <input
                                            type="text"
                                            value={propertyInfo.location}
                                            onChange={(e) => setPropertyInfo({ ...propertyInfo, location: e.target.value })}
                                            className="w-full h-12 px-4 rounded-xl border border-neutral-300 focus:outline-none focus:ring-2 focus:ring-[#FF385C]/20 focus:border-[#FF385C] transition-all"
                                            placeholder="e.g., Moinabad"
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label className="text-sm font-medium text-neutral-700 mb-1.5 block">Description</label>
                                    <textarea
                                        value={propertyInfo.description}
                                        onChange={(e) => setPropertyInfo({ ...propertyInfo, description: e.target.value })}
                                        rows={2}
                                        className="w-full px-4 py-3 rounded-xl border border-neutral-300 focus:outline-none focus:ring-2 focus:ring-[#FF385C]/20 focus:border-[#FF385C] transition-all resize-none"
                                        placeholder="Describe your property..."
                                    />
                                </div>
                                <div className="grid grid-cols-2 gap-3">
                                    {[
                                        { key: "rent12", label: "12h Price (₹)" },
                                        { key: "rent24", label: "24h Price (₹)" },
                                        { key: "rent36", label: "36h Price (₹)" },
                                        { key: "rent48", label: "48h Price (₹)" },
                                    ].map((item) => (
                                        <div key={item.key}>
                                            <label className="text-sm font-medium text-neutral-700 mb-1.5 block">{item.label}</label>
                                            <input
                                                type="number"
                                                value={propertyInfo[item.key as keyof typeof propertyInfo]}
                                                onChange={(e) => setPropertyInfo({ ...propertyInfo, [item.key]: e.target.value })}
                                                className="w-full h-12 px-4 rounded-xl border border-neutral-300 focus:outline-none focus:ring-2 focus:ring-[#FF385C]/20 focus:border-[#FF385C] transition-all"
                                                placeholder="15000"
                                            />
                                        </div>
                                    ))}
                                </div>
                                <div className="border-2 border-dashed border-neutral-300 rounded-xl p-6 text-center hover:border-[#FF385C] hover:bg-red-50/30 transition-all cursor-pointer">
                                    <Upload className="w-6 h-6 text-neutral-400 mx-auto mb-2" />
                                    <p className="text-sm text-neutral-600 font-medium">Upload Property Images</p>
                                    <p className="text-xs text-neutral-400">PNG, JPG up to 10MB</p>
                                </div>
                            </motion.div>
                        )}

                        {/* Step 3: Verification */}
                        {step === 3 && (
                            <motion.div
                                key="step3"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="space-y-4"
                            >
                                <div className="grid grid-cols-2 gap-3">
                                    <div className="border-2 border-dashed border-neutral-300 rounded-xl p-5 text-center hover:border-[#FF385C] transition-all cursor-pointer">
                                        <Upload className="w-6 h-6 text-neutral-400 mx-auto mb-2" />
                                        <p className="text-sm text-neutral-700 font-medium">Identity Proof</p>
                                        <p className="text-xs text-neutral-400">Aadhaar/Passport</p>
                                    </div>
                                    <div className="border-2 border-dashed border-neutral-300 rounded-xl p-5 text-center hover:border-[#FF385C] transition-all cursor-pointer">
                                        <Upload className="w-6 h-6 text-neutral-400 mx-auto mb-2" />
                                        <p className="text-sm text-neutral-700 font-medium">Property Proof</p>
                                        <p className="text-xs text-neutral-400">Utility Bill</p>
                                    </div>
                                </div>

                                <div className="bg-gradient-to-r from-[#FF385C]/10 to-red-50 rounded-xl p-4 border border-[#FF385C]/20">
                                    <h4 className="font-bold text-neutral-900 text-sm mb-1">Commission: 10%</h4>
                                    <p className="text-xs text-neutral-600">
                                        No monthly fees. You keep 90% of every booking.
                                    </p>
                                </div>

                                <label className="flex items-start gap-3 cursor-pointer">
                                    <input
                                        type="checkbox"
                                        checked={agreedToTerms}
                                        onChange={(e) => setAgreedToTerms(e.target.checked)}
                                        className="w-5 h-5 mt-0.5 rounded border-neutral-300 text-[#FF385C] focus:ring-[#FF385C]"
                                    />
                                    <span className="text-sm text-neutral-700">
                                        I agree to the{" "}
                                        <Link href="/terms" className="text-[#FF385C] font-semibold hover:underline">Terms</Link>{" "}
                                        and{" "}
                                        <Link href="/privacy" className="text-[#FF385C] font-semibold hover:underline">Privacy Policy</Link>
                                    </span>
                                </label>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {/* Buttons */}
                    <div className="flex gap-3 pt-2">
                        {step > 1 && (
                            <button
                                onClick={handleBack}
                                className="flex items-center gap-2 px-6 py-3 rounded-xl font-medium text-neutral-700 bg-neutral-100 hover:bg-neutral-200 transition-colors"
                            >
                                <ArrowLeft className="w-4 h-4" />
                                Back
                            </button>
                        )}
                        <button
                            onClick={handleNext}
                            disabled={isLoading || (step === 3 && !agreedToTerms)}
                            className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-[#FF385C] to-[#E31C5F] text-white py-3 rounded-xl font-bold hover:shadow-lg hover:shadow-red-200 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {isLoading ? (
                                "Submitting..."
                            ) : step === 3 ? (
                                "Submit"
                            ) : (
                                <>
                                    Continue
                                    <ArrowRight className="w-4 h-4" />
                                </>
                            )}
                        </button>
                    </div>
                </div>
            </motion.div>
        </main>
    );
}
