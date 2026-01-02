"use client";

import React, { useState, useCallback, memo } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Heart, Star, MapPin, Check } from "lucide-react";
import { Farmhouse } from "@/data/farmhouses";
import { useFavorites } from "@/context/FavoritesContext";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

interface PropertyCardProps {
    farmhouse: Farmhouse;
    index?: number;
    variant?: 'default' | 'featured' | 'hero';
}

// Generate a mock verified date based on farmhouse id
const getVerifiedDate = (id: string) => {
    const baseDate = new Date();
    const daysAgo = (parseInt(id) * 7) % 30;
    baseDate.setDate(baseDate.getDate() - daysAgo);
    return baseDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
};

// Generate basera score based on rating (scaled to 10)
const getBaseraScore = (rating: number) => {
    return Math.min(10, Math.round(rating * 2) / 2).toFixed(1);
};

const PropertyCardComponent = ({ farmhouse, index = 0, variant = 'default' }: PropertyCardProps) => {
    if (!farmhouse) return null;

    const [activeSlide, setActiveSlide] = useState(0);
    const { isFavorite, toggleFavorite } = useFavorites();
    const favorite = isFavorite(farmhouse.id);
    const [isHovered, setIsHovered] = useState(false);

    const handleFavoriteClick = useCallback((e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        toggleFavorite(farmhouse.id);
    }, [farmhouse.id, toggleFavorite]);

    const handleDotClick = useCallback((slideIndex: number, e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setActiveSlide(slideIndex);
    }, []);

    const images = farmhouse.images && farmhouse.images.length > 0
        ? farmhouse.images
        : ['/placeholder-farmhouse.jpg'];

    const verifiedDate = getVerifiedDate(farmhouse.id);
    const baseraScore = getBaseraScore(farmhouse.rating);

    // Hero variant
    if (variant === 'hero') {
        return (
            <Link href={`/properties/${farmhouse.id}`} className="block h-full relative" draggable={false}>
                <motion.div
                    className={cn(
                        "relative h-full rounded-3xl overflow-hidden cursor-pointer transition-all duration-500 ease-out group",
                        isHovered ? "min-w-[420px]" : "min-w-[320px]"
                    )}
                    onMouseEnter={() => setIsHovered(true)}
                    onMouseLeave={() => setIsHovered(false)}
                    layout
                >
                    <div
                        className="w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                        style={{ backgroundImage: `url(${images[0]})` }}
                    />
                    <div className={cn(
                        "absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-6"
                    )}>
                        <div className="flex items-start justify-between transform -translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                            <div className="bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-full flex items-center gap-2 shadow-sm">
                                <Check className="w-3 h-3 text-green-600" />
                                <span className="text-[10px] font-bold uppercase tracking-wider text-neutral-900 font-inter">Verified {verifiedDate}</span>
                            </div>
                            <div className="bg-neutral-900/80 backdrop-blur-md px-3 py-1.5 rounded-full flex items-center gap-1">
                                <Star className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />
                                <span className="text-sm font-bold text-white font-inter">{baseraScore}</span>
                            </div>
                        </div>
                        <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75">
                            <h3 className="text-2xl font-bold text-white mb-2 leading-tight font-inter text-left">{farmhouse.name}</h3>
                            <p className="text-white/90 text-sm mb-5 flex items-center gap-1.5 font-inter text-left">
                                <MapPin className="w-4 h-4 text-[#FF385C]" /> {farmhouse.location}
                            </p>
                            <div className="flex items-end justify-between w-full">
                                <div className="text-left">
                                    <p className="text-white/70 text-xs font-inter uppercase tracking-wider mb-1">Starting from</p>
                                    <p className="text-white font-bold text-2xl font-inter">₹{farmhouse.basePrice.toLocaleString()}</p>
                                </div>
                                <Button className="bg-[#FF385C] hover:bg-[#FF385C]/90 text-white rounded-full px-6 h-10 text-sm font-bold font-inter shadow-lg shadow-red-500/20">
                                    View
                                </Button>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </Link>
        );
    }

    // Featured variant
    if (variant === 'featured') {
        return (
            <Link href={`/properties/${farmhouse.id}`} className="block h-full">
                <motion.div
                    className="relative w-full h-full rounded-3xl overflow-hidden cursor-pointer group"
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                >
                    <div
                        className="w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                        style={{ backgroundImage: `url(${images[0]})` }}
                    />
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                        <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                            <h3 className="text-xl font-bold text-white mb-1 font-inter">{farmhouse.name}</h3>
                            <p className="text-neutral-200 text-sm mb-4 flex items-center gap-1 font-inter">
                                <MapPin className="w-4 h-4" /> {farmhouse.location}
                            </p>
                            <div className="flex items-center justify-between">
                                <p className="text-white font-bold text-lg font-inter">₹{farmhouse.basePrice.toLocaleString()}</p>
                                <button className="bg-[#FF385C] text-white px-4 py-2 rounded-full text-sm font-bold font-inter">
                                    View Details
                                </button>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </Link>
        );
    }

    // Default variant with framer-motion animations
    return (
        <Link href={`/properties/${farmhouse.id}`} className="block group">
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{
                    duration: 0.5,
                    delay: index * 0.08,
                    ease: [0.25, 0.1, 0.25, 1]
                }}
                whileHover={{ y: -8 }}
                className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-shadow duration-300 overflow-hidden border border-neutral-100"
            >
                {/* Image Section */}
                <div className="relative aspect-[4/3] overflow-hidden bg-neutral-200">
                    {/* Image Slider */}
                    <div className="relative w-full h-full">
                        {images.map((image, imgIndex) => (
                            <motion.div
                                key={imgIndex}
                                className="absolute inset-0 w-full h-full"
                                initial={false}
                                animate={{
                                    opacity: activeSlide === imgIndex ? 1 : 0,
                                    scale: activeSlide === imgIndex ? 1 : 1.05,
                                }}
                                transition={{ duration: 0.5 }}
                            >
                                <div
                                    className="w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                                    style={{ backgroundImage: `url(${image})` }}
                                />
                            </motion.div>
                        ))}
                    </div>

                    {/* Top Badges Row */}
                    <div className="absolute top-3 left-3 right-3 flex items-start justify-between z-10">
                        {/* Verified Badge */}
                        <motion.div
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.2 + index * 0.05 }}
                            className="bg-white/95 backdrop-blur-sm px-2.5 py-1.5 rounded-full flex items-center gap-1.5 shadow-sm"
                        >
                            <div className="w-4 h-4 rounded-full bg-green-500 flex items-center justify-center">
                                <Check className="w-2.5 h-2.5 text-white" />
                            </div>
                            <span className="text-[10px] font-semibold text-neutral-700 font-inter">Verified {verifiedDate}</span>
                        </motion.div>

                        {/* Star Rating */}
                        <motion.div
                            initial={{ opacity: 0, x: 10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.3 + index * 0.05 }}
                            className="bg-neutral-900/85 backdrop-blur-sm px-2.5 py-1.5 rounded-full flex items-center gap-1 shadow-sm"
                        >
                            <Star className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />
                            <span className="text-xs font-bold text-white font-inter">{baseraScore}/10</span>
                        </motion.div>
                    </div>

                    {/* Favorite Button */}
                    <motion.button
                        onClick={handleFavoriteClick}
                        whileHover={{ scale: 1.15 }}
                        whileTap={{ scale: 0.9 }}
                        className="absolute top-14 right-3 w-8 h-8 rounded-full bg-white/90 backdrop-blur-sm hover:bg-white shadow-md flex items-center justify-center z-10 transition-colors"
                    >
                        <Heart className={cn(
                            "w-4 h-4 transition-colors",
                            favorite ? "fill-[#FF385C] text-[#FF385C]" : "text-neutral-600"
                        )} />
                    </motion.button>

                    {/* Pagination Dots */}
                    {images.length > 1 && (
                        <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-1.5 z-10">
                            {images.map((_, dotIndex) => (
                                <button
                                    key={dotIndex}
                                    onClick={(e) => handleDotClick(dotIndex, e)}
                                    className={cn(
                                        "transition-all duration-300 rounded-full",
                                        activeSlide === dotIndex
                                            ? "w-2 h-2 bg-white shadow-sm"
                                            : "w-1.5 h-1.5 bg-white/60 hover:bg-white/80"
                                    )}
                                    aria-label={`Go to slide ${dotIndex + 1}`}
                                />
                            ))}
                        </div>
                    )}

                    {/* Gradient Overlay */}
                    <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/30 to-transparent pointer-events-none" />
                </div>

                {/* Content Section */}
                <div className="p-4">
                    {/* Title & Location */}
                    <div className="mb-3">
                        <h3 className="text-base font-bold text-neutral-900 line-clamp-1 group-hover:text-[#FF385C] transition-colors font-inter mb-1">
                            {farmhouse.name}
                        </h3>
                        <div className="flex items-center gap-1 text-neutral-500 text-sm">
                            <MapPin className="w-3.5 h-3.5" />
                            <span className="line-clamp-1">{farmhouse.location}</span>
                        </div>
                    </div>

                    {/* Quick Amenities */}
                    <div className="flex flex-wrap gap-1.5 mb-4">
                        {farmhouse.amenities.slice(0, 3).map((amenity, i) => (
                            <span
                                key={i}
                                className="text-[10px] font-medium text-neutral-600 bg-neutral-100 px-2 py-1 rounded-full"
                            >
                                {amenity}
                            </span>
                        ))}
                        {farmhouse.amenities.length > 3 && (
                            <span className="text-[10px] font-medium text-neutral-500 bg-neutral-100 px-2 py-1 rounded-full">
                                +{farmhouse.amenities.length - 3}
                            </span>
                        )}
                    </div>

                    {/* Price & CTA Row */}
                    <div className="flex items-center justify-between pt-3 border-t border-neutral-100">
                        <div>
                            <span className="text-lg font-bold text-neutral-900">
                                ₹{farmhouse.basePrice.toLocaleString()}
                            </span>
                            <span className="text-xs text-neutral-500 ml-1">/ 12h</span>
                        </div>
                        <motion.div
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.97 }}
                        >
                            <Button
                                size="sm"
                                className="bg-[#FF385C] hover:bg-[#E31C5F] text-white rounded-full px-5 h-9 text-sm font-bold shadow-md shadow-red-200 transition-all"
                            >
                                Book Now
                            </Button>
                        </motion.div>
                    </div>
                </div>
            </motion.div>
        </Link>
    );
};

export const PropertyCard = memo(PropertyCardComponent);
export default PropertyCard;