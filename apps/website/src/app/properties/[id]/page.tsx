"use client";

import React, { useState } from "react";
import { useParams, notFound } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { FARMHOUSES } from "@/data/farmhouses";
import { Button } from "@/components/ui/button";
import { Star, MapPin, Users, Bath, Maximize, ShieldCheck, MessageCircle, Phone, CheckCircle2, Clock, X, ChevronDown, Heart, Share2, Calendar, Check } from "lucide-react";
import PropertyCard from "@/components/PropertyCard";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

// Mock user reviews data
const USER_REVIEWS = [
    {
        id: 1,
        name: "Ananya Sharma",
        avatar: "https://ui-avatars.com/api/?name=Ananya+Sharma&background=FF385C&color=fff",
        rating: 5,
        date: "November 2024",
        comment: "Absolutely stunning property! The views were breathtaking and the host was incredibly responsive. The pool was clean and the BBQ area was perfect for our family gathering. Highly recommend!",
    },
    {
        id: 2,
        name: "Rahul Mehta",
        avatar: "https://ui-avatars.com/api/?name=Rahul+Mehta&background=4CAF50&color=fff",
        rating: 5,
        date: "October 2024",
        comment: "We had an amazing weekend getaway here. The farmhouse exceeded our expectations - spacious rooms, modern amenities, and absolutely peaceful surroundings. Will definitely come back!",
    },
    {
        id: 3,
        name: "Priya Patel",
        avatar: "https://ui-avatars.com/api/?name=Priya+Patel&background=9C27B0&color=fff",
        rating: 4,
        date: "September 2024",
        comment: "Great location and beautiful interiors. The only minor issue was WiFi connectivity, but otherwise everything was perfect for our team offsite.",
    },
];

// Generate basera score
const getBaseraScore = (rating: number) => {
    return Math.min(10, Math.round(rating * 2) / 2).toFixed(1);
};

export default function PropertyDetailsPage() {
    const params = useParams();
    const id = params.id as string;
    const farmhouse = FARMHOUSES.find((f) => f.id === id);

    const [duration, setDuration] = useState("12 Hours");
    const [guests, setGuests] = useState(1);
    const [showAllPhotos, setShowAllPhotos] = useState(false);
    const [showAllReviews, setShowAllReviews] = useState(false);
    const [isFavorite, setIsFavorite] = useState(false);

    if (!farmhouse) {
        return notFound();
    }

    const durationHours = parseInt(duration.split(" ")[0]);
    const totalPrice = (farmhouse.basePrice / 12) * durationHours;
    const similarProperties = FARMHOUSES.filter(f => f.id !== id).slice(0, 3);
    const baseraScore = getBaseraScore(farmhouse.rating);

    return (
        <main className="min-h-screen bg-white font-inter">
            <Navbar />

            {/* Hero Image Gallery */}
            <section className="pt-20">
                <div className="container mx-auto px-4 lg:px-8">
                    {/* Title Bar */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex flex-wrap items-center justify-between gap-4 py-6"
                    >
                        <div>
                            <h1 className="text-2xl md:text-3xl font-bold text-neutral-900 mb-2">{farmhouse.name}</h1>
                            <div className="flex items-center gap-4 text-sm text-neutral-600">
                                <div className="flex items-center gap-1">
                                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                                    <span className="font-bold text-neutral-900">{baseraScore}</span>
                                    <span className="text-neutral-500">· 120 reviews</span>
                                </div>
                                <div className="flex items-center gap-1">
                                    <MapPin className="w-4 h-4 text-[#FF385C]" />
                                    <span className="underline cursor-pointer hover:text-[#FF385C]">{farmhouse.location}</span>
                                </div>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            <button className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-neutral-100 transition-colors">
                                <Share2 className="w-4 h-4" />
                                <span className="font-medium text-sm">Share</span>
                            </button>
                            <button
                                onClick={() => setIsFavorite(!isFavorite)}
                                className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-neutral-100 transition-colors"
                            >
                                <Heart className={cn("w-4 h-4", isFavorite && "fill-[#FF385C] text-[#FF385C]")} />
                                <span className="font-medium text-sm">Save</span>
                            </button>
                        </div>
                    </motion.div>

                    {/* Image Grid */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.1 }}
                        className="grid grid-cols-4 grid-rows-2 gap-2 h-[400px] md:h-[480px] rounded-2xl overflow-hidden"
                    >
                        <div
                            className="col-span-2 row-span-2 relative cursor-pointer group"
                            onClick={() => setShowAllPhotos(true)}
                        >
                            <img src={farmhouse.images[0]} alt={farmhouse.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
                        </div>
                        {farmhouse.images.slice(1, 5).map((img, idx) => (
                            <div
                                key={idx}
                                className="relative cursor-pointer group overflow-hidden"
                                onClick={() => setShowAllPhotos(true)}
                            >
                                <img src={img} alt={`Gallery ${idx + 2}`} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
                                {idx === 3 && farmhouse.images.length > 5 && (
                                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                                        <span className="text-white font-bold text-lg">+{farmhouse.images.length - 5} more</span>
                                    </div>
                                )}
                            </div>
                        ))}
                    </motion.div>

                    {/* Show All Photos Button */}
                    <div className="flex justify-end -mt-12 mr-4 relative z-10">
                        <button
                            onClick={() => setShowAllPhotos(true)}
                            className="bg-white px-4 py-2 rounded-lg shadow-md border border-neutral-200 font-medium text-sm hover:bg-neutral-50 transition-colors flex items-center gap-2"
                        >
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
                            </svg>
                            Show all photos
                        </button>
                    </div>
                </div>
            </section>

            {/* Photo Modal */}
            <AnimatePresence>
                {showAllPhotos && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[100] bg-black text-white overflow-y-auto"
                    >
                        <div className="sticky top-0 p-4 flex justify-between items-center bg-black/80 backdrop-blur-md z-10">
                            <h2 className="text-xl font-bold">Photo Gallery</h2>
                            <button onClick={() => setShowAllPhotos(false)} className="p-2 bg-white/10 rounded-full hover:bg-white/20">
                                <X className="w-6 h-6" />
                            </button>
                        </div>
                        <div className="container mx-auto px-4 py-8 grid grid-cols-1 md:grid-cols-2 gap-4">
                            {farmhouse.images.map((img, idx) => (
                                <img key={idx} src={img} alt={`Gallery ${idx}`} className="w-full rounded-xl" />
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Main Content */}
            <div className="container mx-auto px-4 lg:px-8 py-8">
                <div className="grid lg:grid-cols-3 gap-8 lg:gap-12">

                    {/* Left Column */}
                    <div className="lg:col-span-2 space-y-8">

                        {/* Property Type & Stats */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="flex items-center justify-between pb-6 border-b border-neutral-200"
                        >
                            <div>
                                <h2 className="text-xl font-semibold text-neutral-900 mb-1">
                                    Entire {farmhouse.type} hosted by {farmhouse.owner.name}
                                </h2>
                                <p className="text-neutral-600">
                                    {farmhouse.bedrooms} bedrooms · {farmhouse.bathrooms} bathrooms · {farmhouse.area} sqft
                                </p>
                            </div>
                            <img
                                src={farmhouse.owner.image}
                                alt={farmhouse.owner.name}
                                className="w-14 h-14 rounded-full border-2 border-white shadow-md"
                            />
                        </motion.div>

                        {/* Key Features */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.25 }}
                            className="space-y-5"
                        >
                            <div className="flex gap-4">
                                <div className="p-3 bg-neutral-100 rounded-xl">
                                    <ShieldCheck className="w-6 h-6 text-[#FF385C]" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-neutral-900">Basera Verified</h3>
                                    <p className="text-sm text-neutral-600">This property has been inspected and verified by our team.</p>
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <div className="p-3 bg-neutral-100 rounded-xl">
                                    <Calendar className="w-6 h-6 text-[#FF385C]" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-neutral-900">Free cancellation</h3>
                                    <p className="text-sm text-neutral-600">Cancel up to 24 hours before check-in for a full refund.</p>
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <div className="p-3 bg-neutral-100 rounded-xl">
                                    <Check className="w-6 h-6 text-[#FF385C]" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-neutral-900">Self check-in</h3>
                                    <p className="text-sm text-neutral-600">Check yourself in with the keypad.</p>
                                </div>
                            </div>
                        </motion.div>

                        <div className="h-px bg-neutral-200" />

                        {/* Description */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                        >
                            <h2 className="text-xl font-semibold text-neutral-900 mb-4">About this place</h2>
                            <p className="text-neutral-600 leading-relaxed">{farmhouse.description}</p>
                        </motion.div>

                        <div className="h-px bg-neutral-200" />

                        {/* Amenities */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.35 }}
                        >
                            <h2 className="text-xl font-semibold text-neutral-900 mb-6">What this place offers</h2>
                            <div className="grid grid-cols-2 gap-4">
                                {farmhouse.amenities.map(amenity => (
                                    <div key={amenity} className="flex items-center gap-3 py-3">
                                        <CheckCircle2 className="w-5 h-5 text-neutral-600" />
                                        <span className="text-neutral-700">{amenity}</span>
                                    </div>
                                ))}
                            </div>
                        </motion.div>

                        <div className="h-px bg-neutral-200" />

                        {/* Reviews Section */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4 }}
                        >
                            <div className="flex items-center gap-2 mb-6">
                                <Star className="w-5 h-5 fill-neutral-900 text-neutral-900" />
                                <span className="text-xl font-semibold">{baseraScore}</span>
                                <span className="text-neutral-600">· 120 reviews</span>
                            </div>

                            <div className="space-y-6">
                                {USER_REVIEWS.slice(0, showAllReviews ? USER_REVIEWS.length : 2).map((review) => (
                                    <div key={review.id} className="border-b border-neutral-100 pb-6 last:border-0">
                                        <div className="flex items-center gap-3 mb-3">
                                            <img src={review.avatar} alt={review.name} className="w-10 h-10 rounded-full" />
                                            <div>
                                                <h4 className="font-semibold text-neutral-900">{review.name}</h4>
                                                <p className="text-sm text-neutral-500">{review.date}</p>
                                            </div>
                                        </div>
                                        <p className="text-neutral-600 leading-relaxed">{review.comment}</p>
                                    </div>
                                ))}
                            </div>

                            {USER_REVIEWS.length > 2 && (
                                <button
                                    onClick={() => setShowAllReviews(!showAllReviews)}
                                    className="mt-4 px-6 py-3 border border-neutral-900 rounded-lg font-semibold text-neutral-900 hover:bg-neutral-50 transition-colors"
                                >
                                    {showAllReviews ? 'Show less' : `Show all ${USER_REVIEWS.length} reviews`}
                                </button>
                            )}
                        </motion.div>

                        <div className="h-px bg-neutral-200" />

                        {/* Location */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.45 }}
                        >
                            <h2 className="text-xl font-semibold text-neutral-900 mb-4">Where you'll be</h2>
                            <div className="rounded-2xl overflow-hidden border border-neutral-200">
                                <div className="aspect-[16/9] bg-neutral-200">
                                    <iframe
                                        src={`https://www.google.com/maps/embed/v1/place?key=AIzaSyBFw0Qbyq9zTFTd-tUY6dZWTgaQzuU17R8&q=${encodeURIComponent(farmhouse.location)}&zoom=12`}
                                        className="w-full h-full border-0"
                                        allowFullScreen
                                        loading="lazy"
                                    />
                                </div>
                            </div>
                            <p className="mt-4 font-semibold text-neutral-900">{farmhouse.location}</p>
                        </motion.div>

                        <div className="h-px bg-neutral-200" />

                        {/* Host Section */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.5 }}
                            className="flex items-start gap-6"
                        >
                            <img
                                src={farmhouse.owner.image}
                                alt={farmhouse.owner.name}
                                className="w-16 h-16 rounded-full"
                            />
                            <div className="flex-1">
                                <h2 className="text-xl font-semibold text-neutral-900 mb-1">Hosted by {farmhouse.owner.name}</h2>
                                <p className="text-neutral-600 mb-4">{farmhouse.owner.role}</p>
                                <div className="flex gap-3">
                                    <Button variant="outline" className="rounded-lg gap-2">
                                        <MessageCircle className="w-4 h-4" />
                                        Message Host
                                    </Button>
                                </div>
                            </div>
                        </motion.div>

                    </div>

                    {/* Right Column - Booking Widget */}
                    <div className="lg:col-span-1">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                            className="sticky top-24"
                        >
                            <div className="bg-white rounded-2xl p-6 shadow-xl border border-neutral-200">
                                {/* Price Header */}
                                <div className="flex items-baseline gap-1 mb-6">
                                    <span className="text-2xl font-bold text-neutral-900">₹{totalPrice.toLocaleString()}</span>
                                    <span className="text-neutral-600">/ {durationHours} hours</span>
                                </div>

                                {/* Date/Guests Grid */}
                                <div className="border border-neutral-300 rounded-xl overflow-hidden mb-4">
                                    <div className="grid grid-cols-2 border-b border-neutral-300">
                                        <div className="p-3 border-r border-neutral-300">
                                            <label className="text-[10px] font-bold uppercase text-neutral-600">Check-in</label>
                                            <p className="font-semibold text-neutral-900">Dec 24, 2025</p>
                                        </div>
                                        <div className="p-3">
                                            <label className="text-[10px] font-bold uppercase text-neutral-600">Check-out</label>
                                            <p className="font-semibold text-neutral-900">Dec 25, 2025</p>
                                        </div>
                                    </div>
                                    <div className="p-3 flex items-center justify-between">
                                        <div>
                                            <label className="text-[10px] font-bold uppercase text-neutral-600">Guests</label>
                                            <p className="font-semibold text-neutral-900">{guests} guest{guests > 1 ? 's' : ''}</p>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <button
                                                onClick={() => setGuests(Math.max(1, guests - 1))}
                                                className="w-8 h-8 rounded-full border border-neutral-300 flex items-center justify-center font-bold hover:border-neutral-900 transition-colors"
                                            >
                                                -
                                            </button>
                                            <button
                                                onClick={() => setGuests(guests + 1)}
                                                className="w-8 h-8 rounded-full border border-neutral-300 flex items-center justify-center font-bold hover:border-neutral-900 transition-colors"
                                            >
                                                +
                                            </button>
                                        </div>
                                    </div>
                                </div>

                                {/* Duration Selector */}
                                <div className="mb-4">
                                    <label className="text-[10px] font-bold uppercase text-neutral-600 block mb-2">Duration</label>
                                    <div className="grid grid-cols-2 gap-2">
                                        {["12 Hours", "24 Hours", "36 Hours", "48 Hours"].map(opt => (
                                            <button
                                                key={opt}
                                                onClick={() => setDuration(opt)}
                                                className={cn(
                                                    "py-3 rounded-lg text-sm font-semibold transition-all",
                                                    duration === opt
                                                        ? "bg-neutral-900 text-white"
                                                        : "bg-neutral-100 text-neutral-700 hover:bg-neutral-200"
                                                )}
                                            >
                                                {opt}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {/* Book Now Button - PROMINENT */}
                                <Button
                                    size="lg"
                                    className="w-full h-14 bg-gradient-to-r from-[#FF385C] to-[#E31C5F] hover:from-[#E31C5F] hover:to-[#FF385C] text-white rounded-xl text-lg font-bold shadow-lg shadow-red-200 transition-all"
                                >
                                    Book Now
                                </Button>

                                <p className="text-center text-sm text-neutral-500 mt-3">You won't be charged yet</p>

                                {/* Price Breakdown */}
                                <div className="space-y-3 pt-5 mt-5 border-t border-neutral-200">
                                    <div className="flex justify-between text-neutral-700">
                                        <span className="underline cursor-pointer">₹{farmhouse.basePrice.toLocaleString()} × {durationHours / 12} slot{durationHours > 12 ? 's' : ''}</span>
                                        <span>₹{totalPrice.toLocaleString()}</span>
                                    </div>
                                    <div className="flex justify-between text-neutral-700">
                                        <span className="underline cursor-pointer">Service fee</span>
                                        <span>₹500</span>
                                    </div>
                                    <div className="flex justify-between font-bold text-neutral-900 pt-3 border-t border-neutral-200">
                                        <span>Total</span>
                                        <span>₹{(totalPrice + 500).toLocaleString()}</span>
                                    </div>
                                </div>
                            </div>

                            {/* Report Link */}
                            <div className="mt-4 text-center">
                                <button className="text-sm text-neutral-600 underline hover:text-neutral-900">
                                    Report this listing
                                </button>
                            </div>
                        </motion.div>
                    </div>

                </div>
            </div>

            {/* Similar Properties */}
            <section className="bg-neutral-50 py-16">
                <div className="container mx-auto px-4 lg:px-8">
                    <h2 className="text-2xl font-bold text-neutral-900 mb-8">You might also like</h2>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {similarProperties.map((prop, idx) => (
                            <PropertyCard key={prop.id} farmhouse={prop} index={idx} />
                        ))}
                    </div>
                </div>
            </section>

            {/* Mobile Sticky Booking Bar */}
            <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-neutral-200 p-4 lg:hidden z-40">
                <div className="flex items-center justify-between">
                    <div>
                        <div className="flex items-baseline gap-1">
                            <span className="text-lg font-bold">₹{totalPrice.toLocaleString()}</span>
                            <span className="text-neutral-600 text-sm">/ {durationHours}h</span>
                        </div>
                        <div className="flex items-center gap-1 text-sm text-neutral-600">
                            <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                            <span className="font-semibold text-neutral-900">{baseraScore}</span>
                            <span>· 120 reviews</span>
                        </div>
                    </div>
                    <Button className="bg-gradient-to-r from-[#FF385C] to-[#E31C5F] text-white rounded-lg px-8 h-12 font-bold shadow-lg">
                        Reserve
                    </Button>
                </div>
            </div>

            <Footer />
        </main>
    );
}
