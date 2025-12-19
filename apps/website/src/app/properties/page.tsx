"use client";

import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Search, MapPin, Calendar, Users, SlidersHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import PropertyCard from "@/components/PropertyCard";
import { motion } from "framer-motion";
import { FARMHOUSES } from "@/data/farmhouses";

export default function PropertiesPage() {
    return (
        <main className="min-h-screen bg-gray-50 font-inter">
            <Navbar />

            <div className="pt-28 pb-20 container mx-auto px-6 lg:px-8">

                {/* Search Bar Section */}
                <div className="max-w-5xl mx-auto mb-12">
                    <div className="bg-white rounded-2xl shadow-xl p-3 md:p-4 border border-neutral-100 flex flex-col md:flex-row gap-4 md:items-center">

                        {/* Location Input */}
                        <div className="flex-1 relative border-b md:border-b-0 md:border-r border-neutral-200 pb-3 md:pb-0 md:pr-4">
                            <label className="text-xs font-bold text-neutral-500 uppercase tracking-wider block mb-1">Where</label>
                            <div className="flex items-center gap-2">
                                <Search className="w-5 h-5 text-primary" />
                                <input
                                    type="text"
                                    placeholder="Search destinations"
                                    className="w-full outline-none text-neutral-900 font-medium placeholder:text-neutral-400"
                                />
                            </div>
                        </div>

                        {/* Date Input */}
                        <div className="flex-1 relative border-b md:border-b-0 md:border-r border-neutral-200 pb-3 md:pb-0 md:px-4">
                            <label className="text-xs font-bold text-neutral-500 uppercase tracking-wider block mb-1">Check-in - Check-out</label>
                            <div className="flex items-center gap-2">
                                <Calendar className="w-5 h-5 text-neutral-400" />
                                <div className="text-neutral-900 font-medium">Add dates</div>
                            </div>
                        </div>

                        {/* Guests Input */}
                        <div className="flex-1 relative pb-2 md:pb-0 md:px-4">
                            <label className="text-xs font-bold text-neutral-500 uppercase tracking-wider block mb-1">Who</label>
                            <div className="flex items-center gap-2">
                                <Users className="w-5 h-5 text-neutral-400" />
                                <div className="text-neutral-900 font-medium">Add guests</div>
                            </div>
                        </div>

                        {/* Search Button */}
                        <div className="md:pl-2">
                            <Button size="lg" className="w-full md:w-auto h-12 md:h-14 rounded-xl bg-primary hover:bg-primary/90 text-white font-bold text-lg shadow-md px-8">
                                Search
                            </Button>
                        </div>
                    </div>

                    {/* Quick Filters */}
                    <div className="flex items-center gap-3 mt-6 overflow-x-auto pb-2 scrollbar-hide">
                        <Button variant="outline" className="rounded-full border-neutral-300 hover:border-primary hover:bg-primary/5 text-neutral-600 gap-2">
                            <SlidersHorizontal className="w-4 h-4" /> Filters
                        </Button>
                        {["Pool", "Pet Friendly", "Large Groups", "Farmhouse", "Villa", "Budget"].map(tag => (
                            <Button key={tag} variant="ghost" className="rounded-full bg-white border border-neutral-200 text-neutral-600 hover:border-neutral-300 hover:bg-neutral-50 whitespace-nowrap">
                                {tag}
                            </Button>
                        ))}
                    </div>
                </div>

                {/* Listings Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                    {FARMHOUSES.map((prop, idx) => (
                        <motion.div
                            key={prop.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.4, delay: idx * 0.1 }}
                        >
                            <PropertyCard farmhouse={prop} index={idx} />
                        </motion.div>
                    ))}
                </div>
            </div>

            <Footer />
        </main>
    );
}
