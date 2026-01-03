"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle, Upload, MoveLeft, ArrowRight, ArrowLeft, Home, User, FileText, Plus, Minus } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

// Common farmhouse amenities
const AMENITIES = [
    { id: 'pool', name: 'Swimming Pool' },
    { id: 'bbq', name: 'BBQ/Grill' },
    { id: 'gazebo', name: 'Gazebo' },
    { id: 'wifi', name: 'WiFi' },
    { id: 'ac', name: 'Air Conditioning' },
    { id: 'parking', name: 'Parking' },
    { id: 'garden', name: 'Garden' },
    { id: 'jacuzzi', name: 'Jacuzzi' },
    { id: 'fireplace', name: 'Fireplace' },
    { id: 'bonfire', name: 'Bonfire Area' },
    { id: 'kitchen', name: 'Kitchen' },
    { id: 'pets', name: 'Pet Friendly' },
    { id: 'games', name: 'Indoor Games' },
    { id: 'sports', name: 'Sports Court' },
    { id: 'projector', name: 'Projector/Theatre' },
    { id: 'music', name: 'Music System' },
];

interface AmenityState {
    selected: boolean;
    chargedSeparately: boolean;
    price: string;
}

interface NumberSelectorProps {
    label: string;
    value: number;
    onChange: (v: number) => void;
    min?: number;
    max?: number;
}

const NumberSelector = ({ label, value, onChange, min = 0, max = 20 }: NumberSelectorProps) => (
    <div className="flex-1 bg-neutral-50 p-4 rounded-xl border border-neutral-200">
        <p className="text-sm font-semibold text-neutral-700 mb-3 text-center">{label}</p>
        <div className="flex items-center justify-center gap-4">
            <button
                type="button"
                onClick={() => onChange(Math.max(min, value - 1))}
                disabled={value <= min}
                className="w-9 h-9 rounded-full bg-white border border-neutral-300 flex items-center justify-center disabled:opacity-30 hover:bg-neutral-100 transition-colors"
            >
                <Minus className="w-4 h-4 text-neutral-700" />
            </button>
            <span className="text-xl font-bold text-neutral-900 min-w-[30px] text-center">{value}</span>
            <button
                type="button"
                onClick={() => onChange(Math.min(max, value + 1))}
                disabled={value >= max}
                className="w-9 h-9 rounded-full bg-white border border-neutral-300 flex items-center justify-center disabled:opacity-30 hover:bg-neutral-100 transition-colors"
            >
                <Plus className="w-4 h-4 text-neutral-700" />
            </button>
        </div>
    </div>
);

export default function HostOnboardingPage() {
    const [step, setStep] = useState(1);
    const [isLoading, setIsLoading] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);
    const [agreedToTerms, setAgreedToTerms] = useState(false);

    // Step 1: Personal & Location
    const [personalInfo, setPersonalInfo] = useState({
        name: "",
        phone: "",
        address: ""
    });

    // Step 2: Property Details
    const [propertyDetails, setPropertyDetails] = useState({
        bedrooms: 2,
        bathrooms: 2,
        guestLimit: 6,
        guestsAllowed: 6,
        extraGuestCharge: "",
    });

    const [amenities, setAmenities] = useState<Record<string, AmenityState>>(
        AMENITIES.reduce((acc, a) => ({
            ...acc,
            [a.id]: { selected: false, chargedSeparately: false, price: '' }
        }), {})
    );

    // Pricing
    const [pricing, setPricing] = useState({
        weekday12h: '',
        weekday24h: '',
        weekday36h: '',
        weekday48h: '',
        weekend12h: '',
        weekend24h: '',
        weekend36h: '',
        weekend48h: '',
    });

    // Step 3: Commission & Ownership
    const [isOwner, setIsOwner] = useState(true);
    const [bankDetails, setBankDetails] = useState({ accountNumber: '', ifsc: '', accountName: '' });

    const toggleAmenity = (id: string) => {
        setAmenities(prev => ({
            ...prev,
            [id]: { ...prev[id], selected: !prev[id].selected }
        }));
    };

    const toggleAmenityCharging = (id: string) => {
        setAmenities(prev => ({
            ...prev,
            [id]: { ...prev[id], chargedSeparately: !prev[id].chargedSeparately }
        }));
    };

    const setAmenityPrice = (id: string, price: string) => {
        const numericPrice = price.replace(/[^0-9]/g, '');
        setAmenities(prev => ({
            ...prev,
            [id]: { ...prev[id], price: numericPrice }
        }));
    };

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

    // Calculate commission preview
    const basePrice = parseFloat(pricing.weekday24h) || 0;
    const commission = basePrice * 0.07;
    const hostEarnings = basePrice - commission;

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
                            <h2 className="text-3xl font-bold text-white mb-3">Details Submitted! 🎉</h2>
                            <p className="text-white/80 mb-8">
                                {isOwner
                                    ? "Your property is under review. We'll verify and activate it within 24-48 hours."
                                    : "We'll call you to verify the property details."}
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
                className="w-full lg:w-1/2 flex flex-col justify-start items-center p-6 lg:p-12 relative overflow-y-auto"
            >
                {/* Back Button - Mobile */}
                <Link href="/" className="absolute top-6 left-6 flex items-center gap-2 text-neutral-500 hover:text-neutral-900 transition-colors">
                    <MoveLeft className="w-5 h-5" />
                    <span className="text-sm font-medium">Back</span>
                </Link>

                <div className="w-full max-w-lg space-y-6 mt-10">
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

                    {/* Progress Bar */}
                    <div className="space-y-2">
                        <div className="h-1.5 bg-neutral-200 rounded-full">
                            <div
                                className="h-full bg-[#FF385C] rounded-full transition-all duration-300"
                                style={{ width: `${(step / 3) * 100}%` }}
                            />
                        </div>
                        <p className="text-xs font-semibold text-neutral-500">Step {step} of 3</p>
                    </div>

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
                        {/* Step 1: Personal & Location Details */}
                        {step === 1 && (
                            <motion.div
                                key="step1"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="space-y-5"
                            >
                                <h3 className="text-lg font-bold text-neutral-900">Personal Details</h3>
                                <p className="text-sm text-neutral-500 -mt-3">Tell us about yourself</p>

                                <div>
                                    <label className="text-sm font-medium text-neutral-700 mb-1.5 block">Full Name *</label>
                                    <input
                                        type="text"
                                        value={personalInfo.name}
                                        onChange={(e) => setPersonalInfo({ ...personalInfo, name: e.target.value })}
                                        className="w-full h-12 px-4 rounded-xl border border-neutral-300 focus:outline-none focus:ring-2 focus:ring-[#FF385C]/20 focus:border-[#FF385C] transition-all"
                                        placeholder="Enter your full name"
                                    />
                                </div>
                                <div>
                                    <label className="text-sm font-medium text-neutral-700 mb-1.5 block">Phone Number *</label>
                                    <input
                                        type="tel"
                                        value={personalInfo.phone}
                                        onChange={(e) => setPersonalInfo({ ...personalInfo, phone: e.target.value })}
                                        className="w-full h-12 px-4 rounded-xl border border-neutral-300 focus:outline-none focus:ring-2 focus:ring-[#FF385C]/20 focus:border-[#FF385C] transition-all"
                                        placeholder="+91 XXXXX XXXXX"
                                    />
                                </div>

                                <h3 className="text-lg font-bold text-neutral-900 pt-4">Property Location</h3>
                                <p className="text-sm text-neutral-500 -mt-3">Search and locate your property</p>

                                <div>
                                    <label className="text-sm font-medium text-neutral-700 mb-1.5 block">Property Address *</label>
                                    <textarea
                                        value={personalInfo.address}
                                        onChange={(e) => setPersonalInfo({ ...personalInfo, address: e.target.value })}
                                        rows={3}
                                        className="w-full px-4 py-3 rounded-xl border border-neutral-300 focus:outline-none focus:ring-2 focus:ring-[#FF385C]/20 focus:border-[#FF385C] transition-all resize-none"
                                        placeholder="Start typing your address..."
                                    />
                                </div>

                                {/* Map Placeholder */}
                                <div className="bg-neutral-100 rounded-xl p-8 text-center">
                                    <div className="text-neutral-400 text-4xl mb-2">🗺️</div>
                                    <p className="text-sm text-neutral-600 font-medium">Map will update based on your address</p>
                                    <p className="text-xs text-neutral-400">Tap on map to adjust pin location</p>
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
                                className="space-y-5"
                            >
                                <h3 className="text-lg font-bold text-neutral-900">Property Details</h3>
                                <p className="text-sm text-neutral-500 -mt-3">Tell us about your property</p>

                                {/* Room Configuration */}
                                <div className="flex gap-4">
                                    <NumberSelector
                                        label="Bedrooms"
                                        value={propertyDetails.bedrooms}
                                        onChange={(v) => setPropertyDetails({ ...propertyDetails, bedrooms: v })}
                                        min={1}
                                        max={15}
                                    />
                                    <NumberSelector
                                        label="Bathrooms"
                                        value={propertyDetails.bathrooms}
                                        onChange={(v) => setPropertyDetails({ ...propertyDetails, bathrooms: v })}
                                        min={1}
                                        max={15}
                                    />
                                </div>

                                {/* Guest Configuration */}
                                <div className="bg-neutral-50 p-4 rounded-xl border border-neutral-200 space-y-4">
                                    <h4 className="font-semibold text-neutral-800">Guest Capacity</h4>
                                    <div className="grid grid-cols-2 gap-3">
                                        <div>
                                            <label className="text-xs text-neutral-500 block mb-1">Guest Limit</label>
                                            <input
                                                type="number"
                                                value={propertyDetails.guestLimit}
                                                onChange={(e) => setPropertyDetails({ ...propertyDetails, guestLimit: parseInt(e.target.value) || 0 })}
                                                className="w-full h-10 px-3 rounded-lg border border-neutral-300 text-center focus:outline-none focus:border-[#FF385C]"
                                                placeholder="0"
                                            />
                                        </div>
                                        <div>
                                            <label className="text-xs text-neutral-500 block mb-1">Guests Allowed</label>
                                            <input
                                                type="number"
                                                value={propertyDetails.guestsAllowed}
                                                onChange={(e) => setPropertyDetails({ ...propertyDetails, guestsAllowed: parseInt(e.target.value) || 0 })}
                                                className="w-full h-10 px-3 rounded-lg border border-neutral-300 text-center focus:outline-none focus:border-[#FF385C]"
                                                placeholder="0"
                                            />
                                        </div>
                                    </div>
                                    {propertyDetails.guestLimit !== propertyDetails.guestsAllowed && (
                                        <div className="flex items-center justify-between pt-2 border-t border-neutral-200">
                                            <span className="text-sm text-neutral-600">Charge per extra guest (₹)</span>
                                            <input
                                                type="text"
                                                value={propertyDetails.extraGuestCharge}
                                                onChange={(e) => setPropertyDetails({ ...propertyDetails, extraGuestCharge: e.target.value.replace(/[^0-9]/g, '') })}
                                                className="w-24 h-9 px-3 rounded-lg border border-neutral-300 text-center focus:outline-none focus:border-[#FF385C]"
                                                placeholder="500"
                                            />
                                        </div>
                                    )}
                                </div>

                                {/* Amenities */}
                                <div>
                                    <h4 className="font-semibold text-neutral-800 mb-1">Amenities</h4>
                                    <p className="text-xs text-neutral-400 mb-3">Tap to select. Toggle for separate pricing.</p>
                                    <div className="grid grid-cols-2 gap-2 max-h-48 overflow-y-auto pr-1">
                                        {AMENITIES.map((amenity) => {
                                            const state = amenities[amenity.id];
                                            return (
                                                <div key={amenity.id} className="space-y-2">
                                                    <button
                                                        type="button"
                                                        onClick={() => toggleAmenity(amenity.id)}
                                                        className={`w-full px-3 py-2.5 rounded-lg text-left text-sm font-medium transition-all border ${state.selected
                                                            ? 'bg-red-50 border-[#FF385C] text-[#FF385C]'
                                                            : 'bg-white border-neutral-200 text-neutral-600 hover:border-neutral-300'
                                                            }`}
                                                    >
                                                        {amenity.name}
                                                    </button>
                                                    {state.selected && (
                                                        <div className="flex items-center gap-2 px-1">
                                                            <label className="flex items-center gap-1.5 cursor-pointer">
                                                                <input
                                                                    type="checkbox"
                                                                    checked={state.chargedSeparately}
                                                                    onChange={() => toggleAmenityCharging(amenity.id)}
                                                                    className="w-3.5 h-3.5 rounded text-[#FF385C] focus:ring-[#FF385C]"
                                                                />
                                                                <span className="text-xs text-neutral-500">Charged</span>
                                                            </label>
                                                            {state.chargedSeparately && (
                                                                <input
                                                                    type="text"
                                                                    value={state.price}
                                                                    onChange={(e) => setAmenityPrice(amenity.id, e.target.value)}
                                                                    className="flex-1 h-7 px-2 text-xs rounded border border-neutral-200 focus:outline-none focus:border-[#FF385C]"
                                                                    placeholder="₹ Price"
                                                                />
                                                            )}
                                                        </div>
                                                    )}
                                                </div>
                                            );
                                        })}
                                    </div>
                                </div>

                                {/* Pricing */}
                                <div>
                                    <h4 className="font-semibold text-neutral-800 mb-1">Pricing</h4>
                                    <p className="text-xs text-neutral-400 mb-3">Type 0 if not applicable</p>

                                    <p className="text-xs font-semibold text-neutral-600 mb-2">Weekday Rates</p>
                                    <div className="grid grid-cols-4 gap-2 mb-4">
                                        {[
                                            { key: 'weekday12h', label: '12h' },
                                            { key: 'weekday24h', label: '24h' },
                                            { key: 'weekday36h', label: '36h' },
                                            { key: 'weekday48h', label: '48h' },
                                        ].map((item) => (
                                            <div key={item.key}>
                                                <label className="text-[10px] text-neutral-400 block mb-1">{item.label}</label>
                                                <input
                                                    type="text"
                                                    value={pricing[item.key as keyof typeof pricing]}
                                                    onChange={(e) => setPricing({ ...pricing, [item.key]: e.target.value.replace(/[^0-9]/g, '') })}
                                                    className="w-full h-9 px-2 rounded-lg border border-neutral-300 text-sm text-center focus:outline-none focus:border-[#FF385C]"
                                                    placeholder="₹ 0"
                                                />
                                            </div>
                                        ))}
                                    </div>

                                    <p className="text-xs font-semibold text-neutral-600 mb-2">Weekend Rates</p>
                                    <div className="grid grid-cols-4 gap-2">
                                        {[
                                            { key: 'weekend12h', label: '12h' },
                                            { key: 'weekend24h', label: '24h' },
                                            { key: 'weekend36h', label: '36h' },
                                            { key: 'weekend48h', label: '48h' },
                                        ].map((item) => (
                                            <div key={item.key}>
                                                <label className="text-[10px] text-neutral-400 block mb-1">{item.label}</label>
                                                <input
                                                    type="text"
                                                    value={pricing[item.key as keyof typeof pricing]}
                                                    onChange={(e) => setPricing({ ...pricing, [item.key]: e.target.value.replace(/[^0-9]/g, '') })}
                                                    className="w-full h-9 px-2 rounded-lg border border-neutral-300 text-sm text-center focus:outline-none focus:border-[#FF385C]"
                                                    placeholder="₹ 0"
                                                />
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </motion.div>
                        )}

                        {/* Step 3: Commission & Verification */}
                        {step === 3 && (
                            <motion.div
                                key="step3"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="space-y-5"
                            >
                                <h3 className="text-lg font-bold text-neutral-900">Commission & Verification</h3>

                                {/* Commission Structure */}
                                <div className="bg-gradient-to-r from-[#FF385C]/10 to-red-50 rounded-xl p-5 border border-[#FF385C]/20">
                                    <h4 className="font-bold text-neutral-900 mb-2">Our Commission Structure</h4>
                                    <div className="flex items-baseline gap-2 mb-4">
                                        <span className="text-4xl font-bold text-[#FF385C]">7%</span>
                                        <span className="text-neutral-500">per booking</span>
                                    </div>

                                    {basePrice > 0 && (
                                        <div className="space-y-2 pt-3 border-t border-[#FF385C]/20">
                                            <div className="flex justify-between text-sm">
                                                <span className="text-neutral-600">Guest Pays</span>
                                                <span className="font-medium text-neutral-800">₹{basePrice.toLocaleString()}</span>
                                            </div>
                                            <div className="flex justify-between text-sm">
                                                <span className="text-neutral-600">Basera Commission (7%)</span>
                                                <span className="text-neutral-500">-₹{commission.toFixed(0)}</span>
                                            </div>
                                            <div className="flex justify-between text-sm font-bold pt-2 border-t border-neutral-200">
                                                <span className="text-neutral-800">You Receive</span>
                                                <span className="text-green-600">₹{hostEarnings.toFixed(0)}</span>
                                            </div>
                                        </div>
                                    )}
                                </div>

                                {/* Owner Question */}
                                <div className="bg-neutral-50 rounded-xl p-4 border border-neutral-200">
                                    <p className="font-medium text-neutral-800 mb-3">Are you the property owner?</p>
                                    <div className="flex gap-2">
                                        <button
                                            type="button"
                                            onClick={() => setIsOwner(true)}
                                            className={`flex-1 py-2.5 rounded-lg text-sm font-medium transition-all ${isOwner
                                                ? 'bg-[#FF385C] text-white'
                                                : 'bg-white border border-neutral-300 text-neutral-600'
                                                }`}
                                        >
                                            Yes, I'm the owner
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => setIsOwner(false)}
                                            className={`flex-1 py-2.5 rounded-lg text-sm font-medium transition-all ${!isOwner
                                                ? 'bg-[#FF385C] text-white'
                                                : 'bg-white border border-neutral-300 text-neutral-600'
                                                }`}
                                        >
                                            No, I manage it
                                        </button>
                                    </div>
                                </div>

                                {isOwner ? (
                                    <>
                                        {/* Property Proof */}
                                        <div>
                                            <h4 className="font-semibold text-neutral-800 mb-1">Property Ownership Proof</h4>
                                            <p className="text-xs text-neutral-400 mb-3">Upload utility bill not older than 3 months</p>
                                            <div className="border-2 border-dashed border-neutral-300 rounded-xl p-6 text-center hover:border-[#FF385C] transition-all cursor-pointer">
                                                <Upload className="w-6 h-6 text-neutral-400 mx-auto mb-2" />
                                                <p className="text-sm text-neutral-700 font-medium">Upload Utility Bill</p>
                                                <p className="text-xs text-neutral-400">Electricity, Water, or Gas bill</p>
                                            </div>
                                        </div>

                                        {/* Bank Details */}
                                        <div>
                                            <h4 className="font-semibold text-neutral-800 mb-1">Bank Account Details</h4>
                                            <p className="text-xs text-neutral-400 mb-3">For receiving your payouts</p>
                                            <div className="space-y-3">
                                                <div>
                                                    <label className="text-sm font-medium text-neutral-700 mb-1.5 block">Account Holder Name</label>
                                                    <input
                                                        type="text"
                                                        value={bankDetails.accountName}
                                                        onChange={(e) => setBankDetails({ ...bankDetails, accountName: e.target.value })}
                                                        className="w-full h-11 px-4 rounded-xl border border-neutral-300 focus:outline-none focus:ring-2 focus:ring-[#FF385C]/20 focus:border-[#FF385C] transition-all"
                                                        placeholder="Enter name as per bank"
                                                    />
                                                </div>
                                                <div>
                                                    <label className="text-sm font-medium text-neutral-700 mb-1.5 block">Account Number</label>
                                                    <input
                                                        type="text"
                                                        value={bankDetails.accountNumber}
                                                        onChange={(e) => setBankDetails({ ...bankDetails, accountNumber: e.target.value })}
                                                        className="w-full h-11 px-4 rounded-xl border border-neutral-300 focus:outline-none focus:ring-2 focus:ring-[#FF385C]/20 focus:border-[#FF385C] transition-all"
                                                        placeholder="Enter account number"
                                                    />
                                                </div>
                                                <div>
                                                    <label className="text-sm font-medium text-neutral-700 mb-1.5 block">IFSC Code</label>
                                                    <input
                                                        type="text"
                                                        value={bankDetails.ifsc}
                                                        onChange={(e) => setBankDetails({ ...bankDetails, ifsc: e.target.value.toUpperCase() })}
                                                        className="w-full h-11 px-4 rounded-xl border border-neutral-300 focus:outline-none focus:ring-2 focus:ring-[#FF385C]/20 focus:border-[#FF385C] transition-all"
                                                        placeholder="e.g., HDFC0001234"
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                    </>
                                ) : (
                                    <div className="bg-blue-50 rounded-xl p-4 flex gap-3 border border-blue-200">
                                        <div className="text-blue-500 text-xl">ℹ️</div>
                                        <p className="text-sm text-blue-800">
                                            Since you're not the owner, we'll contact you to verify the property details and ownership.
                                            Please ensure your contact information is correct.
                                        </p>
                                    </div>
                                )}

                                {/* Terms Checkbox */}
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
                                    Next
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
