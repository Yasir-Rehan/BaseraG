"use client";

import React, { useState, useMemo } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import { FARMHOUSES } from "@/data/farmhouses";
import { ArrowLeft, Calendar, Clock, ArrowRight, CheckCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const TIME_OPTIONS = Array.from({ length: 24 }, (_, i) => {
    const hour = i.toString().padStart(2, "0");
    return `${hour}:00`;
});

const DURATION_OPTIONS = [
    { label: "12 Hours", value: 12 },
    { label: "24 Hours", value: 24 },
    { label: "36 Hours", value: 36 },
    { label: "48 Hours", value: 48 },
];

export default function BookingPage() {
    const params = useParams();
    const router = useRouter();
    const farmhouse = FARMHOUSES.find((f) => f.id === params.id);

    const [step, setStep] = useState<"config" | "invoice">("config");
    const [selectedDate, setSelectedDate] = useState<Date>(new Date());
    const [selectedTime, setSelectedTime] = useState("12:00");
    const [duration, setDuration] = useState(12);
    const [isLoading, setIsLoading] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);

    // Generate next 14 days for date selection
    const dateOptions = useMemo(() => {
        const dates = [];
        for (let i = 0; i < 14; i++) {
            const d = new Date();
            d.setDate(d.getDate() + i);
            dates.push(d);
        }
        return dates;
    }, []);

    // Calculate checkout
    const checkOutDate = useMemo(() => {
        const d = new Date(selectedDate);
        const [hours] = selectedTime.split(":").map(Number);
        d.setHours(hours, 0, 0, 0);
        return new Date(d.getTime() + duration * 60 * 60 * 1000);
    }, [selectedDate, selectedTime, duration]);

    // Pricing
    const baseRate = farmhouse ? farmhouse.basePrice / 12 : 0;
    const stayCost = baseRate * duration;
    const advanceAmount = stayCost * 0.5;

    const formatDate = (date: Date) => {
        return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
    };

    const formatTime = (date: Date) => {
        return date.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
    };

    const handlePayment = () => {
        setIsLoading(true);
        setTimeout(() => {
            setIsLoading(false);
            setShowSuccess(true);
        }, 2000);
    };

    if (!farmhouse) {
        return (
            <main className="min-h-screen bg-neutral-50 font-inter flex items-center justify-center">
                <div className="text-center">
                    <p className="text-xl text-neutral-600 mb-4">Property not found</p>
                    <Link href="/properties" className="text-primary font-bold">Back to Properties</Link>
                </div>
            </main>
        );
    }

    return (
        <main className="min-h-screen bg-neutral-50 font-inter">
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
                            <h2 className="text-3xl font-bold text-neutral-900 mb-3">Booking Confirmed!</h2>
                            <p className="text-neutral-600 mb-8">
                                Your booking for {farmhouse.name} has been confirmed. Check your email for details.
                            </p>
                            <Link
                                href="/trips"
                                className="inline-block bg-primary text-white px-8 py-4 rounded-xl font-bold hover:bg-primary/90 transition-colors"
                            >
                                View My Trips
                            </Link>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            <div className="container mx-auto px-6 lg:px-8 pt-28 pb-16 max-w-4xl">
                {/* Header */}
                <div className="flex items-center gap-4 mb-8">
                    <button onClick={() => router.back()} className="p-2 rounded-full bg-neutral-100 hover:bg-neutral-200 transition-colors">
                        <ArrowLeft className="w-5 h-5" />
                    </button>
                    <div>
                        <h1 className="text-2xl font-bold text-neutral-900">
                            {step === "config" ? "Configure Your Stay" : "Payment"}
                        </h1>
                        <p className="text-neutral-500">{farmhouse.name}</p>
                    </div>
                </div>

                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Left: Booking Form */}
                    <div className="lg:col-span-2">
                        {step === "config" ? (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="bg-white rounded-2xl p-6 shadow-sm"
                            >
                                {/* Date Selection */}
                                <div className="mb-8">
                                    <h3 className="text-lg font-bold text-neutral-900 mb-4 flex items-center gap-2">
                                        <Calendar className="w-5 h-5 text-primary" />
                                        Select Date
                                    </h3>
                                    <div className="flex gap-3 overflow-x-auto pb-2">
                                        {dateOptions.map((date, idx) => {
                                            const isSelected = date.toDateString() === selectedDate.toDateString();
                                            return (
                                                <button
                                                    key={idx}
                                                    onClick={() => setSelectedDate(date)}
                                                    className={`flex-shrink-0 w-16 py-3 rounded-xl text-center transition-all ${isSelected
                                                            ? "bg-primary text-white"
                                                            : "bg-neutral-100 text-neutral-700 hover:bg-neutral-200"
                                                        }`}
                                                >
                                                    <div className="text-xs">{date.toLocaleDateString("en-US", { weekday: "short" })}</div>
                                                    <div className="text-lg font-bold">{date.getDate()}</div>
                                                </button>
                                            );
                                        })}
                                    </div>
                                </div>

                                {/* Time Selection */}
                                <div className="mb-8">
                                    <h3 className="text-lg font-bold text-neutral-900 mb-4 flex items-center gap-2">
                                        <Clock className="w-5 h-5 text-primary" />
                                        Check-in Time
                                    </h3>
                                    <div className="flex gap-2 overflow-x-auto pb-2">
                                        {TIME_OPTIONS.map((time) => (
                                            <button
                                                key={time}
                                                onClick={() => setSelectedTime(time)}
                                                className={`flex-shrink-0 px-4 py-2 rounded-lg font-medium transition-all ${selectedTime === time
                                                        ? "bg-neutral-900 text-white"
                                                        : "bg-neutral-100 text-neutral-600 hover:bg-neutral-200"
                                                    }`}
                                            >
                                                {time}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {/* Duration Selection */}
                                <div className="mb-8">
                                    <h3 className="text-lg font-bold text-neutral-900 mb-4">Duration</h3>
                                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                                        {DURATION_OPTIONS.map((opt) => (
                                            <button
                                                key={opt.value}
                                                onClick={() => setDuration(opt.value)}
                                                className={`py-3 rounded-xl font-semibold transition-all ${duration === opt.value
                                                        ? "bg-primary/10 text-primary border-2 border-primary"
                                                        : "bg-neutral-100 text-neutral-600 border-2 border-transparent hover:bg-neutral-200"
                                                    }`}
                                            >
                                                {opt.label}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {/* Preview */}
                                <div className="bg-neutral-50 rounded-xl p-4 flex items-center justify-between mb-6">
                                    <div className="text-center">
                                        <p className="text-xs text-neutral-500 mb-1">Check In</p>
                                        <p className="font-bold text-neutral-900">{formatDate(selectedDate)}</p>
                                        <p className="text-sm text-neutral-600">{selectedTime}</p>
                                    </div>
                                    <ArrowRight className="w-5 h-5 text-neutral-300" />
                                    <div className="text-center">
                                        <p className="text-xs text-neutral-500 mb-1">Check Out</p>
                                        <p className="font-bold text-neutral-900">{formatDate(checkOutDate)}</p>
                                        <p className="text-sm text-neutral-600">{formatTime(checkOutDate)}</p>
                                    </div>
                                </div>

                                <button
                                    onClick={() => setStep("invoice")}
                                    className="w-full bg-neutral-900 text-white py-4 rounded-xl font-bold text-lg hover:bg-neutral-800 transition-colors"
                                >
                                    Confirm Details
                                </button>
                            </motion.div>
                        ) : (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="bg-white rounded-2xl p-6 shadow-sm"
                            >
                                <h3 className="text-xl font-bold text-neutral-900 mb-6">Invoice</h3>

                                <div className="space-y-4 mb-6">
                                    <div className="flex justify-between">
                                        <span className="text-neutral-600">Property</span>
                                        <span className="font-semibold text-neutral-900">{farmhouse.name}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-neutral-600">Date</span>
                                        <span className="font-semibold text-neutral-900">{formatDate(selectedDate)}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-neutral-600">Duration</span>
                                        <span className="font-semibold text-neutral-900">{duration} Hours</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-neutral-600">Check Out</span>
                                        <span className="font-semibold text-neutral-900">{formatDate(checkOutDate)} {formatTime(checkOutDate)}</span>
                                    </div>
                                    <div className="border-t border-neutral-100 pt-4">
                                        <div className="flex justify-between">
                                            <span className="text-neutral-600">Stay Cost</span>
                                            <span className="font-semibold text-neutral-900">₹{stayCost.toLocaleString()}</span>
                                        </div>
                                    </div>
                                    <div className="flex justify-between text-lg">
                                        <span className="font-bold text-neutral-900">Grand Total</span>
                                        <span className="font-bold text-neutral-900">₹{stayCost.toLocaleString()}</span>
                                    </div>
                                </div>

                                <div className="bg-primary/10 text-primary rounded-xl p-4 text-center mb-6">
                                    <p className="font-semibold">Advance Payable (50%): <span className="font-bold">₹{advanceAmount.toLocaleString()}</span></p>
                                </div>

                                <button
                                    onClick={handlePayment}
                                    disabled={isLoading}
                                    className="w-full bg-primary text-white py-4 rounded-xl font-bold text-lg hover:bg-primary/90 transition-colors disabled:opacity-50"
                                >
                                    {isLoading ? "Processing..." : `Pay ₹${advanceAmount.toLocaleString()} Now`}
                                </button>

                                <button
                                    onClick={() => setStep("config")}
                                    className="w-full text-neutral-600 py-3 text-sm font-medium hover:text-neutral-900 transition-colors mt-2"
                                >
                                    Edit Details
                                </button>
                            </motion.div>
                        )}
                    </div>

                    {/* Right: Property Summary */}
                    <div className="lg:col-span-1">
                        <div className="bg-white rounded-2xl overflow-hidden shadow-sm sticky top-28">
                            <div className="h-40 bg-neutral-200">
                                <img
                                    src={farmhouse.images[0]}
                                    alt={farmhouse.name}
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <div className="p-4">
                                <h3 className="font-bold text-neutral-900 mb-1">{farmhouse.name}</h3>
                                <p className="text-sm text-neutral-600 mb-3">{farmhouse.location}</p>
                                <div className="flex items-center justify-between pt-3 border-t border-neutral-100">
                                    <span className="text-sm text-neutral-600">Base Price</span>
                                    <span className="font-bold text-neutral-900">₹{farmhouse.basePrice.toLocaleString()}/12h</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}
