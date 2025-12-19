"use client";

import React, { useState } from "react";
import { useParams, notFound } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { FARMHOUSES } from "@/data/farmhouses";
import { Button } from "@/components/ui/button";
import { Star, MapPin, Users, Bath, Maximize, ShieldCheck, MessageCircle, Phone, CheckCircle2, Clock, X, ChevronDown } from "lucide-react";
import PropertyCard from "@/components/PropertyCard";
import { motion, AnimatePresence } from "framer-motion";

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

export default function PropertyDetailsPage() {
    const params = useParams();
    const id = params.id as string;
    const farmhouse = FARMHOUSES.find((f) => f.id === id);

    const [duration, setDuration] = useState("12 Hours");
    const [guests, setGuests] = useState(1);
    const [showAllPhotos, setShowAllPhotos] = useState(false);
    const [showAllReviews, setShowAllReviews] = useState(false);

    if (!farmhouse) {
        return notFound();
    }

    const durationHours = parseInt(duration.split(" ")[0]);
    const totalPrice = (farmhouse.basePrice / 12) * durationHours;
    const similarProperties = FARMHOUSES.filter(f => f.id !== id).slice(0, 3);

    return (
        <main className="min-h-screen bg-neutral-50 font-inter">
            <Navbar />

            {/* Image Gallery - Split Layout */}
            <section className="pt-24 pb-8 container mx-auto px-6 lg:px-8">
                <div className="flex gap-3 h-[450px] md:h-[500px] rounded-3xl overflow-hidden">
                    {/* Left: Large Image (70%) */}
                    <div className="w-full md:w-[70%] relative bg-neutral-200 group cursor-pointer" onClick={() => setShowAllPhotos(true)}>
                        <img
                            src={farmhouse.images[0]}
                            alt={farmhouse.name}
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>

                    {/* Right: Stacked Images (30%) with Hover Scroll */}
                    <div className="hidden md:flex w-[30%] h-full relative overflow-hidden group/stack">
                        <div
                            className="flex flex-col w-full absolute inset-0 transition-transform duration-[800ms] ease-out group-hover/stack:-translate-y-[33%]"
                            style={{ height: `${Math.max(2, farmhouse.images.length - 1) * 50}%` }}
                        >
                            {farmhouse.images.slice(1).map((img, idx) => (
                                <div
                                    key={idx}
                                    className="w-full min-h-[50%] relative cursor-pointer group/img"
                                    onClick={() => setShowAllPhotos(true)}
                                >
                                    <img src={img} alt={`Gallery ${idx + 2}`} className="w-full h-full object-cover transition-transform duration-500 group-hover/img:scale-105" />
                                    {idx === 0 && farmhouse.images.length > 3 && (
                                        <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover/stack:opacity-100 transition-opacity">
                                            <span className="text-white font-bold text-lg px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20">
                                                +{farmhouse.images.length - 3} more
                                            </span>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                        {/* Scroll Indicator */}
                        <div className="absolute right-2 top-1/2 -translate-y-1/2 w-1 h-16 bg-white/30 rounded-full opacity-40 group-hover/stack:opacity-80 transition-opacity" />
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

            <div className="container mx-auto px-6 lg:px-8 pb-24">
                <div className="grid lg:grid-cols-3 gap-12">

                    {/* Left Column: Details */}
                    <div className="lg:col-span-2 space-y-10">

                        {/* Header */}
                        <div>
                            <div className="flex flex-wrap items-center justify-between gap-4 mb-2">
                                <h1 className="text-3xl md:text-4xl font-bold text-neutral-900">{farmhouse.name}</h1>
                                {farmhouse.isBoosted && (
                                    <span className="bg-neutral-900 text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-1">
                                        <ShieldCheck className="w-3 h-3 text-primary" /> Premium Verified
                                    </span>
                                )}
                            </div>
                            <div className="flex items-center gap-4 text-neutral-500 font-medium">
                                <div className="flex items-center gap-1">
                                    <MapPin className="w-4 h-4 text-primary" />
                                    {farmhouse.location}
                                </div>
                                <div className="flex items-center gap-1">
                                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                                    <span className="text-neutral-900 font-bold">{farmhouse.rating}</span> (120 Reviews)
                                </div>
                            </div>
                        </div>

                        {/* Stats */}
                        <div className="bg-white rounded-2xl p-6 border border-neutral-100 shadow-sm flex flex-wrap gap-8 justify-around lg:justify-start">
                            <div className="flex items-center gap-3">
                                <div className="p-3 bg-neutral-50 rounded-xl"><Users className="w-6 h-6 text-primary" /></div>
                                <div>
                                    <p className="text-sm text-neutral-500 font-bold">Bedrooms</p>
                                    <p className="text-lg font-bold text-neutral-900">{farmhouse.bedrooms} Rooms</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-3">
                                <div className="p-3 bg-neutral-50 rounded-xl"><Bath className="w-6 h-6 text-primary" /></div>
                                <div>
                                    <p className="text-sm text-neutral-500 font-bold">Bathrooms</p>
                                    <p className="text-lg font-bold text-neutral-900">{farmhouse.bathrooms} Baths</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-3">
                                <div className="p-3 bg-neutral-50 rounded-xl"><Maximize className="w-6 h-6 text-primary" /></div>
                                <div>
                                    <p className="text-sm text-neutral-500 font-bold">Area</p>
                                    <p className="text-lg font-bold text-neutral-900">{farmhouse.area} sqft</p>
                                </div>
                            </div>
                        </div>

                        {/* Host Info */}
                        <div className="flex items-center justify-between bg-white p-6 rounded-2xl border border-neutral-100 shadow-sm">
                            <div className="flex items-center gap-4">
                                <img src={farmhouse.owner.image} alt={farmhouse.owner.name} className="w-16 h-16 rounded-full object-cover border-2 border-primary/10" />
                                <div>
                                    <h3 className="text-lg font-bold text-neutral-900">{farmhouse.owner.name}</h3>
                                    <p className="text-primary font-medium text-sm">{farmhouse.owner.role}</p>
                                </div>
                            </div>
                            <div className="flex gap-3">
                                <Button variant="outline" size="icon" className="rounded-xl"><MessageCircle className="w-5 h-5" /></Button>
                                <Button variant="outline" size="icon" className="rounded-xl"><Phone className="w-5 h-5" /></Button>
                            </div>
                        </div>

                        {/* Description */}
                        <div>
                            <h2 className="text-2xl font-bold text-neutral-900 mb-4">About this stay</h2>
                            <p className="text-neutral-600 leading-relaxed text-lg">{farmhouse.description}</p>
                        </div>

                        <div className="h-px bg-neutral-200" />

                        {/* Amenities */}
                        <div>
                            <h2 className="text-2xl font-bold text-neutral-900 mb-6">Home Facilities</h2>
                            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                                {farmhouse.amenities.map(amenity => (
                                    <div key={amenity} className="flex items-center gap-3 p-4 bg-neutral-50 rounded-2xl hover:bg-white hover:shadow-md transition-all border border-transparent hover:border-neutral-100">
                                        <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                                        <span className="font-bold text-neutral-900">{amenity}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Property Policies */}
                        <div>
                            <h2 className="text-2xl font-bold text-neutral-900 mb-6">Property Policies</h2>
                            <div className="grid md:grid-cols-2 gap-6 bg-white p-6 rounded-3xl border border-neutral-100 shadow-sm">
                                <div className="space-y-4">
                                    <div className="flex items-center gap-3">
                                        <Clock className="w-5 h-5 text-neutral-400" />
                                        <span className="text-neutral-600">Check-in: <span className="text-neutral-900 font-bold">02:00 PM</span></span>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <Clock className="w-5 h-5 text-neutral-400" />
                                        <span className="text-neutral-600">Check-out: <span className="text-neutral-900 font-bold">11:00 AM</span></span>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <Users className="w-5 h-5 text-neutral-400" />
                                        <span className="text-neutral-600">Max Guests: <span className="text-neutral-900 font-bold">15</span></span>
                                    </div>
                                </div>
                                <div className="space-y-4">
                                    <div className="flex items-center gap-3">
                                        <ShieldCheck className="w-5 h-5 text-neutral-400" />
                                        <span className="text-neutral-600">Security Deposit Required</span>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <CheckCircle2 className="w-5 h-5 text-neutral-400" />
                                        <span className="text-neutral-600">Govt ID Required</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Reviews Section */}
                        <div>
                            <h2 className="text-2xl font-bold text-neutral-900 mb-6">Guest Reviews</h2>

                            {/* Rating Summary */}
                            <div className="bg-white rounded-3xl p-6 border border-neutral-100 shadow-sm mb-6">
                                <div className="flex items-center gap-4 mb-4">
                                    <div className="flex items-center gap-2">
                                        <Star className="w-8 h-8 fill-yellow-400 text-yellow-400" />
                                        <span className="text-4xl font-black text-neutral-900">{farmhouse.rating}</span>
                                    </div>
                                    <div>
                                        <div className="font-bold text-neutral-900">Guest Favourite</div>
                                        <div className="text-sm text-neutral-500">Based on 120 reviews</div>
                                    </div>
                                </div>
                                <div className="flex flex-wrap gap-2">
                                    {["Great hospitality", "Clean", "Quiet area", "Great communication", "Well equipped"].map(badge => (
                                        <span key={badge} className="px-3 py-1 bg-neutral-100 rounded-full text-sm font-medium text-neutral-700">
                                            {badge}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            {/* User Reviews */}
                            <div className="space-y-4">
                                {USER_REVIEWS.slice(0, showAllReviews ? USER_REVIEWS.length : 2).map((review, idx) => (
                                    <motion.div
                                        key={review.id}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: idx * 0.1 }}
                                        className="bg-white rounded-2xl p-5 border border-neutral-100 shadow-sm"
                                    >
                                        <div className="flex items-start gap-4 mb-3">
                                            <img src={review.avatar} alt={review.name} className="w-12 h-12 rounded-full" />
                                            <div className="flex-1">
                                                <div className="flex items-center justify-between">
                                                    <h4 className="font-bold text-neutral-900">{review.name}</h4>
                                                    <div className="flex items-center gap-1">
                                                        {[...Array(review.rating)].map((_, i) => (
                                                            <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                                                        ))}
                                                    </div>
                                                </div>
                                                <p className="text-sm text-neutral-500">{review.date}</p>
                                            </div>
                                        </div>
                                        <p className="text-neutral-600 leading-relaxed">{review.comment}</p>
                                    </motion.div>
                                ))}
                            </div>

                            {/* Show More Button */}
                            {USER_REVIEWS.length > 2 && (
                                <button
                                    onClick={() => setShowAllReviews(!showAllReviews)}
                                    className="mt-4 w-full py-3 border border-neutral-200 rounded-xl font-bold text-neutral-700 hover:bg-neutral-50 transition-colors flex items-center justify-center gap-2"
                                >
                                    {showAllReviews ? 'Show Less' : `Show More Reviews`}
                                    <ChevronDown className={`w-4 h-4 transition-transform ${showAllReviews ? 'rotate-180' : ''}`} />
                                </button>
                            )}
                        </div>

                        {/* Map Section */}
                        <div>
                            <h2 className="text-2xl font-bold text-neutral-900 mb-6">Location</h2>
                            <div className="bg-white rounded-3xl overflow-hidden border border-neutral-100 shadow-sm">
                                <div className="aspect-video bg-neutral-200 relative">
                                    <iframe
                                        src={`https://www.google.com/maps/embed/v1/place?key=AIzaSyBFw0Qbyq9zTFTd-tUY6dZWTgaQzuU17R8&q=${encodeURIComponent(farmhouse.location)}&zoom=12`}
                                        className="w-full h-full border-0"
                                        allowFullScreen
                                        loading="lazy"
                                        referrerPolicy="no-referrer-when-downgrade"
                                    />
                                </div>
                                <div className="p-4">
                                    <div className="flex items-center gap-2 text-neutral-700">
                                        <MapPin className="w-5 h-5 text-primary" />
                                        <span className="font-medium">{farmhouse.location}</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="h-px bg-neutral-200" />

                        {/* Similar Properties */}
                        <div>
                            <h2 className="text-2xl font-bold text-neutral-900 mb-6">You may also like</h2>
                            <div className="grid md:grid-cols-2 gap-6">
                                {similarProperties.map((prop, idx) => (
                                    <PropertyCard key={prop.id} farmhouse={prop} index={idx} />
                                ))}
                            </div>
                        </div>

                    </div>

                    {/* Right Column: Booking Widget */}
                    <div className="relative">
                        <div className="sticky top-28 bg-white rounded-3xl p-6 lg:p-8 shadow-xl border border-neutral-100">
                            <div className="flex justify-between items-end mb-6">
                                <div>
                                    <span className="text-3xl font-bold text-neutral-900">₹{totalPrice.toLocaleString()}</span>
                                    <span className="text-neutral-500 font-medium"> / {durationHours} hours</span>
                                </div>
                                <div className="text-sm font-bold text-green-600 bg-green-50 px-3 py-1 rounded-full">
                                    Available
                                </div>
                            </div>

                            <div className="space-y-6">
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-neutral-500 uppercase tracking-wider">Check-in</label>
                                    <div className="w-full h-12 rounded-xl border border-neutral-200 flex items-center px-4 font-bold text-neutral-900 cursor-pointer hover:border-primary transition-colors">
                                        Dec 24, 2025
                                    </div>
                                </div>

                                <div className="space-y-3">
                                    <label className="text-xs font-bold text-neutral-500 uppercase tracking-wider">Duration</label>
                                    <div className="grid grid-cols-2 gap-3">
                                        {["12 Hours", "24 Hours", "36 Hours", "48 Hours"].map(opt => (
                                            <button
                                                key={opt}
                                                onClick={() => setDuration(opt)}
                                                className={`py-3 rounded-xl text-sm font-bold transition-all ${duration === opt
                                                    ? "bg-primary text-white shadow-lg"
                                                    : "bg-neutral-50 text-neutral-600 hover:bg-neutral-100"
                                                    }`}
                                            >
                                                {opt}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div className="space-y-3">
                                    <label className="text-xs font-bold text-neutral-500 uppercase tracking-wider">Guests</label>
                                    <div className="flex items-center justify-between bg-neutral-50 rounded-xl p-2 px-4">
                                        <button onClick={() => setGuests(Math.max(1, guests - 1))} className="w-8 h-8 rounded-lg bg-white shadow-sm flex items-center justify-center font-bold text-xl hover:text-primary">-</button>
                                        <span className="font-bold text-neutral-900">{guests} Guests</span>
                                        <button onClick={() => setGuests(guests + 1)} className="w-8 h-8 rounded-lg bg-white shadow-sm flex items-center justify-center font-bold text-xl hover:text-primary">+</button>
                                    </div>
                                </div>

                                <div className="space-y-2 pt-4 border-t border-neutral-100 text-sm">
                                    <div className="flex justify-between text-neutral-600">
                                        <span>Base Price</span>
                                        <span>₹{farmhouse.basePrice.toLocaleString()}</span>
                                    </div>
                                    <div className="flex justify-between text-neutral-600">
                                        <span>Service Fee</span>
                                        <span>₹500</span>
                                    </div>
                                    <div className="flex justify-between font-bold text-lg text-neutral-900 pt-2">
                                        <span>Total</span>
                                        <span>₹{(totalPrice + 500).toLocaleString()}</span>
                                    </div>
                                </div>

                                <Button size="lg" className="w-full h-14 bg-primary hover:bg-primary/90 text-white rounded-xl text-lg font-bold shadow-lg shadow-primary/25">
                                    Book Now
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <Footer />
        </main>
    );
}
