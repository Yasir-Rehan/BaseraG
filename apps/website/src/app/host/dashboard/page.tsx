"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import { FARMHOUSES } from "@/data/farmhouses";
import {
    LayoutDashboard, Calendar, Rocket, History, ShieldCheck, ChevronDown,
    TrendingUp, Users, XCircle, ChevronLeft, ChevronRight, Clock, ArrowRight
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

// Mock Data Generators
const PERIODS = ["This Month", "6 Months", "1 Year"];
const TIME_OPTIONS = Array.from({ length: 24 }, (_, i) => `${i.toString().padStart(2, "0")}:00`);
const DURATION_OPTIONS = [12, 24, 36, 48];

const generateData = (period: string, type: "revenue" | "bookings" | "cancellations") => {
    if (period === "This Month") {
        const labels = ["1", "5", "10", "15", "20", "25", "30"];
        const data = type === "revenue"
            ? [12000, 15000, 8000, 22000, 18000, 25000, 30000]
            : type === "bookings" ? [2, 3, 1, 4, 3, 5, 2] : [0, 1, 0, 0, 0, 0, 0];
        return { labels, data };
    } else if (period === "6 Months") {
        const labels = ["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
        const data = type === "revenue"
            ? [150000, 180000, 120000, 200000, 250000, 300000]
            : type === "bookings" ? [15, 18, 12, 20, 25, 30] : [1, 2, 0, 1, 0, 1];
        return { labels, data };
    } else {
        const labels = ["Jan", "Mar", "May", "Jul", "Sep", "Nov"];
        const data = type === "revenue"
            ? [100000, 120000, 110000, 150000, 180000, 220000]
            : type === "bookings" ? [10, 12, 11, 15, 18, 22] : [2, 1, 3, 1, 2, 4];
        return { labels, data };
    }
};

// SVG Line Chart Component
const LineChart = ({ data, labels, color }: { data: number[]; labels: string[]; color: string }) => {
    const width = 400;
    const height = 160;
    const padding = 30;
    const chartWidth = width - padding * 2;
    const chartHeight = height - padding * 2;
    const max = Math.max(...data, 1);

    const points = data.map((val, idx) => ({
        x: padding + (idx / (data.length - 1)) * chartWidth,
        y: padding + chartHeight - (val / max) * chartHeight,
    }));

    const pathD = points.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`).join(" ");
    const areaD = `${pathD} L ${points[points.length - 1].x} ${height - padding} L ${padding} ${height - padding} Z`;

    return (
        <div>
            <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-40">
                <defs>
                    <linearGradient id={`grad-${color}`} x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor={color} stopOpacity="0.2" />
                        <stop offset="100%" stopColor={color} stopOpacity="0" />
                    </linearGradient>
                </defs>
                <path d={areaD} fill={`url(#grad-${color})`} />
                <path d={pathD} stroke={color} strokeWidth="3" fill="none" strokeLinecap="round" />
                {points.map((p, i) => (
                    <circle key={i} cx={p.x} cy={p.y} r="4" fill="white" stroke={color} strokeWidth="2" />
                ))}
            </svg>
            <div className="flex justify-between px-2 text-xs text-neutral-400 -mt-2">
                {labels.map((l, i) => <span key={i}>{l}</span>)}
            </div>
        </div>
    );
};

interface BlockedSlot {
    date: string;
    checkIn: string;
    duration: number;
    checkOut: string;
}

export default function HostDashboardPage() {
    const [selectedPeriod, setSelectedPeriod] = useState(PERIODS[0]);
    const [selectedProperty, setSelectedProperty] = useState(FARMHOUSES[0]);
    const [showPropertyDropdown, setShowPropertyDropdown] = useState(false);
    const [isVerified] = useState(false);
    const [currentMonth, setCurrentMonth] = useState(new Date());
    const [blockedSlots, setBlockedSlots] = useState<BlockedSlot[]>([]);

    // Block Modal State
    const [showBlockModal, setShowBlockModal] = useState(false);
    const [blockDate, setBlockDate] = useState<Date | null>(null);
    const [blockTime, setBlockTime] = useState("12:00");
    const [blockDuration, setBlockDuration] = useState(12);

    const revenue = useMemo(() => generateData(selectedPeriod, "revenue"), [selectedPeriod]);
    const bookings = useMemo(() => generateData(selectedPeriod, "bookings"), [selectedPeriod]);
    const cancellations = useMemo(() => generateData(selectedPeriod, "cancellations"), [selectedPeriod]);

    // Calendar helpers
    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const firstDay = new Date(year, month, 1).getDay();

    // Calculate checkout time
    const checkOutDate = useMemo(() => {
        if (!blockDate) return null;
        const d = new Date(blockDate);
        const [hours] = blockTime.split(":").map(Number);
        d.setHours(hours, 0, 0, 0);
        return new Date(d.getTime() + blockDuration * 60 * 60 * 1000);
    }, [blockDate, blockTime, blockDuration]);

    const formatDateTime = (date: Date) => {
        return date.toLocaleDateString("en-US", { month: "short", day: "numeric" }) + " " +
            date.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
    };

    const handleDateClick = (day: number) => {
        const clickedDate = new Date(year, month, day);
        setBlockDate(clickedDate);
        setBlockTime("12:00");
        setBlockDuration(12);
        setShowBlockModal(true);
    };

    const handleConfirmBlock = () => {
        if (!blockDate || !checkOutDate) return;

        const dateStr = `${blockDate.getFullYear()}-${String(blockDate.getMonth() + 1).padStart(2, "0")}-${String(blockDate.getDate()).padStart(2, "0")}`;

        const newSlot: BlockedSlot = {
            date: dateStr,
            checkIn: blockTime,
            duration: blockDuration,
            checkOut: formatDateTime(checkOutDate),
        };

        setBlockedSlots(prev => [...prev, newSlot]);
        setShowBlockModal(false);
        setBlockDate(null);
    };

    const isDateBlocked = (dateStr: string) => {
        return blockedSlots.some(slot => slot.date === dateStr);
    };

    const removeBlock = (dateStr: string) => {
        setBlockedSlots(prev => prev.filter(slot => slot.date !== dateStr));
    };

    return (
        <main className="min-h-screen bg-neutral-100 font-inter">
            <Navbar />

            {/* Block Date Modal */}
            <AnimatePresence>
                {showBlockModal && blockDate && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
                        onClick={() => setShowBlockModal(false)}
                    >
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            onClick={(e) => e.stopPropagation()}
                            className="bg-white rounded-2xl p-6 max-w-md w-full shadow-xl"
                        >
                            <h3 className="text-xl font-bold text-neutral-900 mb-4">Block Date</h3>
                            <p className="text-neutral-600 mb-6">
                                {blockDate.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" })}
                            </p>

                            {/* Check-in Time */}
                            <div className="mb-6">
                                <label className="flex items-center gap-2 text-sm font-semibold text-neutral-700 mb-3">
                                    <Clock className="w-4 h-4" /> Check-in Time
                                </label>
                                <div className="flex gap-2 overflow-x-auto pb-2">
                                    {TIME_OPTIONS.map((time) => (
                                        <button
                                            key={time}
                                            onClick={() => setBlockTime(time)}
                                            className={`flex-shrink-0 px-3 py-2 rounded-lg text-sm font-medium transition-all ${blockTime === time
                                                    ? "bg-neutral-900 text-white"
                                                    : "bg-neutral-100 text-neutral-600 hover:bg-neutral-200"
                                                }`}
                                        >
                                            {time}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Duration */}
                            <div className="mb-6">
                                <label className="text-sm font-semibold text-neutral-700 mb-3 block">Duration</label>
                                <div className="grid grid-cols-4 gap-2">
                                    {DURATION_OPTIONS.map((dur) => (
                                        <button
                                            key={dur}
                                            onClick={() => setBlockDuration(dur)}
                                            className={`py-2 rounded-lg text-sm font-semibold transition-all ${blockDuration === dur
                                                    ? "bg-primary/10 text-primary border-2 border-primary"
                                                    : "bg-neutral-100 text-neutral-600 border-2 border-transparent"
                                                }`}
                                        >
                                            {dur}h
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Preview */}
                            {checkOutDate && (
                                <div className="bg-neutral-50 rounded-xl p-4 flex items-center justify-between mb-6">
                                    <div className="text-center">
                                        <p className="text-xs text-neutral-500">Check In</p>
                                        <p className="font-bold text-neutral-900">{blockTime}</p>
                                    </div>
                                    <ArrowRight className="w-4 h-4 text-neutral-300" />
                                    <div className="text-center">
                                        <p className="text-xs text-neutral-500">Check Out</p>
                                        <p className="font-bold text-neutral-900">{formatDateTime(checkOutDate)}</p>
                                    </div>
                                </div>
                            )}

                            <div className="flex gap-3">
                                <button
                                    onClick={() => setShowBlockModal(false)}
                                    className="flex-1 py-3 rounded-xl font-bold text-neutral-700 bg-neutral-100 hover:bg-neutral-200"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={handleConfirmBlock}
                                    className="flex-1 py-3 rounded-xl font-bold text-white bg-primary hover:bg-primary/90"
                                >
                                    Confirm Block
                                </button>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            <div className="flex pt-20">
                {/* Sidebar */}
                <aside className="w-64 bg-white border-r border-neutral-200 min-h-[calc(100vh-80px)] p-6 hidden lg:block">
                    <div className="mb-8">
                        <h3 className="text-xs font-bold text-neutral-400 uppercase tracking-wider mb-4">Dashboard</h3>
                        <nav className="space-y-2">
                            <Link href="/host/dashboard" className="flex items-center gap-3 px-4 py-2.5 rounded-xl bg-primary/10 text-primary font-semibold">
                                <LayoutDashboard className="w-5 h-5" />
                                Overview
                            </Link>
                            <a href="#date-blocking" className="flex items-center gap-3 px-4 py-2.5 rounded-xl hover:bg-neutral-50 text-neutral-600 transition-colors">
                                <Calendar className="w-5 h-5" />
                                Date Blocking
                            </a>
                            <Link href="/host/boost" className="flex items-center gap-3 px-4 py-2.5 rounded-xl hover:bg-neutral-50 text-neutral-600 transition-colors">
                                <History className="w-5 h-5" />
                                Boost History
                            </Link>
                        </nav>
                    </div>

                    <div className="mb-8">
                        <h3 className="text-xs font-bold text-neutral-400 uppercase tracking-wider mb-4">Property</h3>
                        <nav className="space-y-2">
                            <Link href="/host/verify" className="flex items-center gap-3 px-4 py-2.5 rounded-xl hover:bg-neutral-50 text-neutral-600 transition-colors">
                                <ShieldCheck className="w-5 h-5" />
                                Verification Status
                                {!isVerified && (
                                    <span className="ml-auto w-2 h-2 rounded-full bg-amber-500" />
                                )}
                            </Link>
                            <Link href="/host/boost" className="flex items-center gap-3 px-4 py-2.5 rounded-xl hover:bg-neutral-50 text-neutral-600 transition-colors">
                                <Rocket className="w-5 h-5" />
                                Boost Property
                            </Link>
                        </nav>
                    </div>

                    {/* Verification Status Card */}
                    {!isVerified && (
                        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
                            <div className="flex items-center gap-2 mb-2">
                                <ShieldCheck className="w-5 h-5 text-amber-600" />
                                <span className="font-bold text-amber-800 text-sm">Not Verified</span>
                            </div>
                            <p className="text-xs text-amber-700 mb-3">Get 3x more bookings with verification.</p>
                            <Link href="/host/verify" className="block text-center text-xs font-bold bg-amber-500 text-white py-2 rounded-lg hover:bg-amber-600 transition-colors">
                                Verify Now
                            </Link>
                        </div>
                    )}
                </aside>

                {/* Main Content */}
                <div className="flex-1 p-6 lg:p-8">
                    {/* Header */}
                    <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
                        <h1 className="text-3xl font-bold text-neutral-900">Dashboard</h1>

                        {/* Property Selector */}
                        <div className="relative">
                            <button
                                onClick={() => setShowPropertyDropdown(!showPropertyDropdown)}
                                className="flex items-center gap-2 bg-white border border-neutral-200 rounded-xl px-4 py-2.5 hover:border-primary transition-colors"
                            >
                                <span className="font-semibold text-neutral-900">{selectedProperty.name}</span>
                                <ChevronDown className={`w-4 h-4 text-neutral-400 transition-transform ${showPropertyDropdown ? "rotate-180" : ""}`} />
                            </button>
                            {showPropertyDropdown && (
                                <div className="absolute top-full mt-2 right-0 bg-white border border-neutral-200 rounded-xl shadow-lg py-2 min-w-[200px] z-50">
                                    {FARMHOUSES.slice(0, 4).map(farm => (
                                        <button
                                            key={farm.id}
                                            onClick={() => { setSelectedProperty(farm); setShowPropertyDropdown(false); }}
                                            className={`w-full text-left px-4 py-2.5 hover:bg-neutral-50 ${selectedProperty.id === farm.id ? "bg-primary/5 text-primary font-semibold" : "text-neutral-700"}`}
                                        >
                                            {farm.name}
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Period Filter */}
                    <div className="flex gap-2 p-1 bg-neutral-200 rounded-xl w-fit mb-8">
                        {PERIODS.map(p => (
                            <button
                                key={p}
                                onClick={() => setSelectedPeriod(p)}
                                className={`px-5 py-2 rounded-lg font-semibold transition-all ${selectedPeriod === p ? "bg-white text-neutral-900 shadow-sm" : "text-neutral-500 hover:text-neutral-700"}`}
                            >
                                {p}
                            </button>
                        ))}
                    </div>

                    {/* Stats Graphs */}
                    <div className="grid lg:grid-cols-3 gap-6 mb-8">
                        {/* Revenue */}
                        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-2xl p-6 shadow-sm">
                            <div className="flex items-center justify-between mb-4">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-xl bg-green-100 flex items-center justify-center">
                                        <TrendingUp className="w-5 h-5 text-green-600" />
                                    </div>
                                    <span className="font-bold text-neutral-900">Revenue</span>
                                </div>
                                <span className="text-xl font-bold text-neutral-900">
                                    ₹{revenue.data[revenue.data.length - 1].toLocaleString()}
                                </span>
                            </div>
                            <p className="text-sm text-neutral-500 mb-4">Based on {selectedPeriod.toLowerCase()} data</p>
                            <LineChart data={revenue.data} labels={revenue.labels} color="#22c55e" />
                            <Link href="/host/boost" className="flex items-center justify-center gap-2 mt-4 w-full bg-primary text-white py-3 rounded-xl font-bold hover:bg-primary/90 transition-colors">
                                <Rocket className="w-4 h-4" />
                                Boost Property
                            </Link>
                        </motion.div>

                        {/* Bookings */}
                        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-white rounded-2xl p-6 shadow-sm">
                            <div className="flex items-center justify-between mb-4">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center">
                                        <Users className="w-5 h-5 text-blue-600" />
                                    </div>
                                    <span className="font-bold text-neutral-900">Bookings</span>
                                </div>
                                <span className="text-xl font-bold text-neutral-900">
                                    {bookings.data.reduce((a, b) => a + b, 0)}
                                </span>
                            </div>
                            <LineChart data={bookings.data} labels={bookings.labels} color="#3b82f6" />
                            {!isVerified && (
                                <div className="bg-amber-50 rounded-xl p-4 mt-4">
                                    <div className="flex items-center gap-2 mb-2">
                                        <ShieldCheck className="w-5 h-5 text-amber-600" />
                                        <span className="font-bold text-amber-800 text-sm">Get Verified Badge</span>
                                    </div>
                                    <p className="text-xs text-amber-700 mb-3">Verified properties get 3x more bookings.</p>
                                    <Link href="/host/verify" className="block text-center text-sm font-bold bg-amber-500 text-white py-2 rounded-lg hover:bg-amber-600 transition-colors">
                                        Verify Now
                                    </Link>
                                </div>
                            )}
                        </motion.div>

                        {/* Cancellations */}
                        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="bg-white rounded-2xl p-6 shadow-sm">
                            <div className="flex items-center justify-between mb-4">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-xl bg-red-100 flex items-center justify-center">
                                        <XCircle className="w-5 h-5 text-red-600" />
                                    </div>
                                    <span className="font-bold text-neutral-900">Cancellations</span>
                                </div>
                                <span className="text-xl font-bold text-red-600">
                                    {cancellations.data.reduce((a, b) => a + b, 0)}
                                </span>
                            </div>
                            <LineChart data={cancellations.data} labels={cancellations.labels} color="#ef4444" />
                        </motion.div>
                    </div>

                    {/* Date Blocking Section */}
                    <div id="date-blocking" className="bg-white rounded-2xl p-6 shadow-sm">
                        <h2 className="text-xl font-bold text-neutral-900 mb-2">Date Blocking</h2>
                        <p className="text-neutral-500 mb-6">Click a date to block availability with check-in time and duration</p>

                        {/* Calendar Header */}
                        <div className="flex items-center justify-between mb-6">
                            <button onClick={() => setCurrentMonth(new Date(year, month - 1))} className="p-2 rounded-lg hover:bg-neutral-100">
                                <ChevronLeft className="w-5 h-5" />
                            </button>
                            <h3 className="text-lg font-bold text-neutral-900">
                                {currentMonth.toLocaleDateString("en-US", { month: "long", year: "numeric" })}
                            </h3>
                            <button onClick={() => setCurrentMonth(new Date(year, month + 1))} className="p-2 rounded-lg hover:bg-neutral-100">
                                <ChevronRight className="w-5 h-5" />
                            </button>
                        </div>

                        {/* Weekdays */}
                        <div className="grid grid-cols-7 gap-2 mb-2">
                            {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(day => (
                                <div key={day} className="text-center text-sm font-bold text-neutral-400 py-2">{day}</div>
                            ))}
                        </div>

                        {/* Calendar Grid */}
                        <div className="grid grid-cols-7 gap-2">
                            {Array.from({ length: firstDay }).map((_, i) => (
                                <div key={`empty-${i}`} className="aspect-square" />
                            ))}
                            {Array.from({ length: daysInMonth }).map((_, i) => {
                                const day = i + 1;
                                const dateStr = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
                                const isBlocked = isDateBlocked(dateStr);
                                const isPast = new Date(year, month, day) < new Date(new Date().setHours(0, 0, 0, 0));

                                return (
                                    <button
                                        key={day}
                                        onClick={() => !isPast && (isBlocked ? removeBlock(dateStr) : handleDateClick(day))}
                                        disabled={isPast}
                                        className={`aspect-square rounded-xl flex items-center justify-center font-semibold transition-all ${isPast ? "bg-neutral-100 text-neutral-300 cursor-not-allowed"
                                                : isBlocked ? "bg-primary text-white"
                                                    : "bg-neutral-50 text-neutral-700 hover:bg-neutral-100"
                                            }`}
                                    >
                                        {day}
                                    </button>
                                );
                            })}
                        </div>

                        {/* Legend */}
                        <div className="flex flex-wrap gap-6 mt-6 text-sm">
                            <div className="flex items-center gap-2">
                                <div className="w-4 h-4 rounded bg-primary" />
                                <span className="text-neutral-600">Blocked</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="w-4 h-4 rounded bg-neutral-50 border border-neutral-200" />
                                <span className="text-neutral-600">Available</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="w-4 h-4 rounded bg-neutral-100" />
                                <span className="text-neutral-600">Past Date</span>
                            </div>
                        </div>

                        {/* Blocked Slots List */}
                        {blockedSlots.length > 0 && (
                            <div className="mt-6 pt-6 border-t border-neutral-100">
                                <h4 className="font-bold text-neutral-900 mb-4">Blocked Slots</h4>
                                <div className="space-y-3">
                                    {blockedSlots.map((slot, idx) => (
                                        <div key={idx} className="flex items-center justify-between bg-neutral-50 rounded-xl p-4">
                                            <div>
                                                <p className="font-semibold text-neutral-900">{new Date(slot.date).toLocaleDateString("en-US", { month: "short", day: "numeric" })}</p>
                                                <p className="text-sm text-neutral-500">{slot.checkIn} → {slot.checkOut} ({slot.duration}h)</p>
                                            </div>
                                            <button onClick={() => removeBlock(slot.date)} className="text-red-500 text-sm font-semibold hover:text-red-600">
                                                Remove
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </main>
    );
}
