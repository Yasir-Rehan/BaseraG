"use client";

import React, { useState, useCallback, memo } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Heart, Star, MapPin } from "lucide-react";
import { Farmhouse } from "@/data/farmhouses";
import { useFavorites } from "@/context/FavoritesContext";

interface PropertyCardProps {
    farmhouse: Farmhouse;
    index?: number;
}

const PropertyCardComponent = ({ farmhouse, index = 0 }: PropertyCardProps) => {
    if (!farmhouse) return null;

    const [activeSlide, setActiveSlide] = useState(0);
    const { isFavorite, toggleFavorite } = useFavorites();
    const favorite = isFavorite(farmhouse.id);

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

    return (
        <Link href={`/properties/${farmhouse.id}`} className="block">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -8 }}
                className="group cursor-pointer bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 w-full relative overflow-hidden"
            >
                {/* Image Slider Container */}
                <div className="relative aspect-[16/9] overflow-hidden rounded-t-2xl bg-neutral-200">
                    {/* Image Slider */}
                    <div className="relative w-full h-full overflow-hidden">
                        {images.map((image, imgIndex) => (
                            <motion.div
                                key={imgIndex}
                                className="absolute inset-0 w-full h-full"
                                initial={false}
                                animate={{
                                    opacity: activeSlide === imgIndex ? 1 : 0,
                                    scale: activeSlide === imgIndex ? 1 : 1.1,
                                }}
                                transition={{ duration: 0.5 }}
                            >
                                <div
                                    className="w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                                    style={{ backgroundImage: `url(${image})` }}
                                />
                            </motion.div>
                        ))}
                    </div>

                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent pointer-events-none" />

                    {/* Pagination Dots */}
                    {images.length > 1 && (
                        <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-1.5 z-10">
                            {images.map((_, dotIndex) => (
                                <button
                                    key={dotIndex}
                                    onClick={(e) => handleDotClick(dotIndex, e)}
                                    className={`transition-all duration-300 rounded-full ${activeSlide === dotIndex
                                        ? 'w-2 h-2 bg-white'
                                        : 'w-1.5 h-1.5 bg-white/50'
                                        }`}
                                    aria-label={`Go to slide ${dotIndex + 1}`}
                                />
                            ))}
                        </div>
                    )}

                    {/* Favorite Button */}
                    <button
                        onClick={handleFavoriteClick}
                        className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 backdrop-blur-sm hover:bg-white shadow-md flex items-center justify-center z-10 transition-all"
                    >
                        <Heart className={`w-5 h-5 transition-colors ${favorite ? 'fill-primary text-primary' : 'text-neutral-600'}`} />
                    </button>

                    {/* Location Badge */}
                    <div className="absolute bottom-3 left-3 z-10">
                        <div className="flex items-center gap-1 text-xs font-semibold text-white bg-black/30 backdrop-blur-md px-2 py-1 rounded-md">
                            <MapPin className="w-3 h-3" />
                            {farmhouse.location}
                        </div>
                    </div>
                </div>

                {/* Content */}
                <div className="p-4">
                    <div className="flex justify-between items-start mb-2">
                        <h3 className="text-lg font-bold text-neutral-900 line-clamp-1 group-hover:text-primary transition-colors flex-1">
                            {farmhouse.name}
                        </h3>
                        <div className="flex items-center gap-1 ml-2">
                            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                            <span className="text-sm font-semibold text-neutral-900">
                                {farmhouse.rating}
                            </span>
                        </div>
                    </div>

                    <p className="text-sm text-neutral-600 mb-3">
                        {farmhouse.location}
                    </p>

                    <div className="flex justify-between items-center pt-2 border-t border-neutral-100">
                        <div>
                            <span className="text-lg font-bold text-neutral-900">
                                ₹{farmhouse.basePrice.toLocaleString()}
                            </span>
                            <span className="text-sm text-neutral-600 font-normal"> / 12h</span>
                        </div>
                        <div className="text-sm font-semibold text-white px-4 py-2 bg-primary rounded-lg hover:bg-primary/90 transition-colors">
                            View Details
                        </div>
                    </div>
                </div>
            </motion.div>
        </Link>
    );
};

export const PropertyCard = memo(PropertyCardComponent);
export default PropertyCard;