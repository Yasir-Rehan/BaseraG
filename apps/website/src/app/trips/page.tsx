"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { FARMHOUSES } from "@/data/farmhouses";
import { ArrowLeft, Calendar, Clock, MapPin, ChevronLeft, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";

// Mock Bookings Data
const UPCOMING_BOOKINGS = [
    { id: "1", propertyId: "1", date: "Dec 24 - Dec 26, 2024", checkIn: "02:00 PM", status: "Confirmed" as const },
    { id: "2", propertyId: "3", date: "Jan 1 - Jan 2, 2025", checkIn: "10:00 AM", status: "Pending" as const },
];

const COMPLETED_BOOKINGS = [
    { id: "3", propertyId: "2", date: "Nov 10 - Nov 12, 2024", checkIn: "11:00 AM", status: "Completed" as const },
    { id: "4", propertyId: "4", date: "Oct 5 - Oct 7, 2024", checkIn: "09:00 AM", status: "Completed" as const },
];

type BookingStatus = "Confirmed" | "Pending" | "Completed";

interface Booking {
    id: string;
    propertyId: string;
    date: string;
    checkIn: string;
    status: BookingStatus;
}

export default function TripsPage() {
    const [activeTab, setActiveTab] = useState<"upcoming" | "completed">("upcoming");
    const bookings = activeTab === "upcoming" ? UPCOMING_BOOKINGS : COMPLETED_BOOKINGS;

    const getStatusStyles = (status: BookingStatus) => {
        switch (status) {
            case "Confirmed":
                return "bg-green-100 text-green-700";
            case "Pending":
                return "bg-amber-100 text-amber-700";
            case "Completed":
                return "bg-blue-100 text-blue-700";
        }
    };

    return (
        <main className="min-h-screen bg-neutral-50 font-inter">
            <Navbar />

            <div className="container mx-auto px-6 lg:px-8 pt-28 pb-16">
                {/* Header */}
                <div className="flex items-center gap-4 mb-8">
                    <Link href="/" className="p-2 rounded-full bg-neutral-100 hover:bg-neutral-200 transition-colors">
                        <ArrowLeft className="w-5 h-5" />
                    </Link>
                    <h1 className="text-3xl font-bold text-neutral-900">My Trips</h1>
                </div>

                {/* Tabs */}
                <div className="flex gap-2 p-1 bg-neutral-100 rounded-xl w-fit mb-8">
                    <button
                        onClick={() => setActiveTab("upcoming")}
                        className={`px-6 py-2.5 rounded-lg font-semibold transition-all ${activeTab === "upcoming"
                                ? "bg-white text-neutral-900 shadow-sm"
                                : "text-neutral-500 hover:text-neutral-700"
                            }`}
                    >
                        Upcoming
                    </button>
                    <button
                        onClick={() => setActiveTab("completed")}
                        className={`px-6 py-2.5 rounded-lg font-semibold transition-all ${activeTab === "completed"
                                ? "bg-white text-neutral-900 shadow-sm"
                                : "text-neutral-500 hover:text-neutral-700"
                            }`}
                    >
                        Completed
                    </button>
                </div>

                {/* Bookings List */}
                {bookings.length > 0 ? (
                    <div className="space-y-4">
                        {bookings.map((booking, idx) => {
                            const property = FARMHOUSES.find(f => f.id === booking.propertyId);
                            if (!property) return null;

                            return (
                                <motion.div
                                    key={booking.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: idx * 0.1 }}
                                    className="bg-white rounded-2xl p-6 shadow-sm border border-neutral-100 hover:shadow-md transition-shadow"
                                >
                                    <div className="flex flex-col md:flex-row gap-6">
                                        {/* Property Image */}
                                        <div className="w-full md:w-48 h-32 rounded-xl overflow-hidden bg-neutral-200 flex-shrink-0">
                                            <img
                                                src={property.images[0]}
                                                alt={property.name}
                                                className="w-full h-full object-cover"
                                            />
                                        </div>

                                        {/* Booking Details */}
                                        <div className="flex-1">
                                            <div className="flex items-start justify-between mb-3">
                                                <div>
                                                    <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold mb-2 ${getStatusStyles(booking.status)}`}>
                                                        {booking.status}
                                                    </span>
                                                    <h3 className="text-xl font-bold text-neutral-900">{property.name}</h3>
                                                </div>
                                            </div>

                                            <div className="flex flex-wrap gap-4 text-sm text-neutral-600">
                                                <div className="flex items-center gap-1.5">
                                                    <Calendar className="w-4 h-4 text-neutral-400" />
                                                    {booking.date}
                                                </div>
                                                <div className="flex items-center gap-1.5">
                                                    <Clock className="w-4 h-4 text-neutral-400" />
                                                    Check-in: <span className="font-semibold text-primary">{booking.checkIn}</span>
                                                </div>
                                                <div className="flex items-center gap-1.5">
                                                    <MapPin className="w-4 h-4 text-neutral-400" />
                                                    {property.location}
                                                </div>
                                            </div>

                                            <div className="flex gap-3 mt-4">
                                                <Link
                                                    href={`/properties/${property.id}`}
                                                    className="px-4 py-2 text-sm font-semibold text-primary border border-primary rounded-lg hover:bg-primary/5 transition-colors"
                                                >
                                                    View Property
                                                </Link>
                                                {booking.status !== "Completed" && (
                                                    <button className="px-4 py-2 text-sm font-semibold text-neutral-600 border border-neutral-200 rounded-lg hover:bg-neutral-50 transition-colors">
                                                        Manage Booking
                                                    </button>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>
                ) : (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex flex-col items-center justify-center py-20 text-center"
                    >
                        <div className="w-24 h-24 rounded-full bg-neutral-100 flex items-center justify-center mb-6">
                            <Calendar className="w-12 h-12 text-neutral-300" />
                        </div>
                        <h2 className="text-2xl font-bold text-neutral-900 mb-2">No {activeTab} bookings</h2>
                        <p className="text-neutral-500 max-w-md mb-8">
                            {activeTab === "upcoming"
                                ? "You don't have any upcoming trips. Start exploring and book your next getaway!"
                                : "You haven't completed any trips yet."}
                        </p>
                        <Link
                            href="/properties"
                            className="bg-primary text-white px-8 py-3 rounded-xl font-bold hover:bg-primary/90 transition-colors"
                        >
                            Explore Properties
                        </Link>
                    </motion.div>
                )}
            </div>

            <Footer />
        </main>
    );
}
