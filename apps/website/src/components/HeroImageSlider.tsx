"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import Link from "next/link";
import { FARMHOUSES } from "@/data/farmhouses";

const FEATURED_PROPERTIES = FARMHOUSES.slice(0, 3);

const HeroImageSlider = () => {
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % FEATURED_PROPERTIES.length);
        }, 5000);
        return () => clearInterval(timer);
    }, [currentIndex]);

    const nextSlide = () => {
        setCurrentIndex((prev) => (prev + 1) % FEATURED_PROPERTIES.length);
    };

    const prevSlide = () => {
        setCurrentIndex((prev) => (prev - 1 + FEATURED_PROPERTIES.length) % FEATURED_PROPERTIES.length);
    };

    const currentProperty = FEATURED_PROPERTIES[currentIndex];

    return (
        <div className="relative w-full h-full mt-20 overflow-hidden bg-neutral-900">
            {/* Clickable Overlay */}
            <Link
                href={`/properties/${currentProperty.id}`}
                className="absolute inset-0 z-10 cursor-pointer"
            />

            <AnimatePresence mode="wait">
                <motion.div
                    key={currentProperty.id}
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="absolute inset-0 w-full h-full"
                >
                    <img
                        src={currentProperty.images[0]}
                        alt={currentProperty.name}
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                </motion.div>
            </AnimatePresence>

            {/* Property Name Only - Single Title, Synced Animation */}
            <AnimatePresence mode="wait">
                <motion.div
                    key={`text-${currentProperty.id}`}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="absolute bottom-12 left-6 md:left-12 z-20 pointer-events-none"
                >
                    {/* Small Featured Tag */}
                    <div className="flex items-center gap-1.5 text-yellow-400 mb-2 text-xs font-medium">
                        <Star className="w-3 h-3 fill-yellow-400" />
                        <span>Featured</span>
                    </div>
                    {/* Property Name - THE ONLY TITLE */}
                    <h2 className="text-2xl md:text-3xl font-bold text-white leading-tight drop-shadow-md">
                        {currentProperty.name}
                    </h2>
                </motion.div>
            </AnimatePresence>

            {/* Controls */}
            <button
                onClick={(e) => { e.preventDefault(); e.stopPropagation(); prevSlide(); }}
                className="absolute right-20 bottom-12 w-10 h-10 flex items-center justify-center rounded-full border border-white/40 text-white hover:bg-white hover:text-black transition-all z-30"
            >
                <ChevronLeft className="w-5 h-5" />
            </button>
            <button
                onClick={(e) => { e.preventDefault(); e.stopPropagation(); nextSlide(); }}
                className="absolute right-6 bottom-12 w-10 h-10 flex items-center justify-center rounded-full border border-white/40 text-white hover:bg-white hover:text-black transition-all z-30"
            >
                <ChevronRight className="w-5 h-5" />
            </button>

            {/* Indicators */}
            <div className="absolute bottom-20 right-6 flex gap-2 z-30">
                {FEATURED_PROPERTIES.map((_, idx) => (
                    <button
                        key={idx}
                        onClick={(e) => { e.preventDefault(); e.stopPropagation(); setCurrentIndex(idx); }}
                        className={`h-1 rounded-full transition-all duration-300 ${idx === currentIndex ? "w-6 bg-white" : "w-2 bg-white/40"}`}
                    />
                ))}
            </div>
        </div>
    );
};

export default HeroImageSlider;
