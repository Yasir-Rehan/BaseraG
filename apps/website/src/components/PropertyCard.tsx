"use client";

import React, { memo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Check, Heart, MapPin, Star } from "lucide-react";
import { Farmhouse } from "@/data/farmhouses";
import { useFavorites } from "@/context/FavoritesContext";
import { formatINR, peaceScore } from "@/lib/listing";
import { cn } from "@/lib/utils";

interface PropertyCardProps {
    farmhouse: Farmhouse;
    index?: number;
    variant?: "default" | "hero";
    /** Set to -1 for repeated carousel copies so keyboard users meet each card once. */
    tabIndex?: number;
}

const VerifiedBadge = () => (
    <div className="bg-white/95 backdrop-blur-sm px-2.5 py-1.5 rounded-full flex items-center gap-1.5 shadow-sm">
        <div className="w-4 h-4 rounded-full bg-green-600 flex items-center justify-center">
            <Check className="w-2.5 h-2.5 text-white" aria-hidden="true" />
        </div>
        <span className="text-xs font-semibold text-neutral-700">Verified</span>
    </div>
);

const ScoreBadge = ({ rating }: { rating: number }) => (
    <div className="bg-neutral-900/85 backdrop-blur-sm px-2.5 py-1.5 rounded-full flex items-center gap-1 shadow-sm">
        <Star className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" aria-hidden="true" />
        <span className="text-xs font-bold text-white">
            <span className="sr-only">Peace Score </span>
            {peaceScore(rating)}/10
        </span>
    </div>
);

const HeroCard = ({ farmhouse, tabIndex }: { farmhouse: Farmhouse; tabIndex?: number }) => (
    <Link
        href={`/properties/${farmhouse.id}`}
        tabIndex={tabIndex}
        draggable={false}
        className="group relative block h-full w-[280px] sm:w-[340px] overflow-hidden rounded-3xl bg-neutral-200 text-left"
    >
        <img
            src={farmhouse.images[0]}
            alt={farmhouse.name}
            loading="lazy"
            draggable={false}
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
        <div className="absolute inset-x-4 top-4 flex items-start justify-between">
            <VerifiedBadge />
            <ScoreBadge rating={farmhouse.rating} />
        </div>
        <div className="absolute inset-x-5 bottom-5 text-white">
            <h3 className="text-xl font-bold leading-tight mb-1 line-clamp-1">{farmhouse.name}</h3>
            <div className="flex items-center gap-1.5 text-sm text-white/90 mb-2">
                <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span className="line-clamp-1">{farmhouse.location}</span>
            </div>
            <div className="text-sm text-white/90">
                From <span className="text-lg font-bold text-white">{formatINR(farmhouse.basePrice)}</span> / 12h
            </div>
        </div>
    </Link>
);

const ListingCard = ({ farmhouse, index }: { farmhouse: Farmhouse; index: number }) => {
    const [activeSlide, setActiveSlide] = useState(0);
    const { isFavorite, toggleFavorite } = useFavorites();
    const favorite = isFavorite(farmhouse.id);
    const { images, amenities } = farmhouse;

    return (
        <motion.article
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.4, delay: Math.min(index, 3) * 0.06, ease: [0.25, 0.1, 0.25, 1] }}
            className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-neutral-100 bg-white shadow-sm transition-shadow duration-300 hover:shadow-xl"
        >
            {/* Photos */}
            <div className="relative aspect-[4/3] overflow-hidden bg-neutral-200">
                {images.map((image, i) => (
                    <img
                        key={image}
                        src={image}
                        alt={activeSlide === i ? `${farmhouse.name}, photo ${i + 1} of ${images.length}` : ""}
                        loading="lazy"
                        className={cn(
                            "absolute inset-0 h-full w-full object-cover transition-all duration-500 group-hover:scale-105",
                            activeSlide === i ? "opacity-100" : "opacity-0"
                        )}
                    />
                ))}
                <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/40 to-transparent pointer-events-none" />

                <div className="absolute top-3 left-3 right-3 flex items-start justify-between pointer-events-none">
                    <VerifiedBadge />
                    <ScoreBadge rating={farmhouse.rating} />
                </div>

                {/* 44px hit area around a smaller visible circle */}
                <button
                    type="button"
                    onClick={() => toggleFavorite(farmhouse.id)}
                    aria-label={`Save ${farmhouse.name}`}
                    aria-pressed={favorite}
                    className="absolute top-12 right-1.5 z-10 flex h-[44px] w-[44px] items-center justify-center rounded-full"
                >
                    <span className="flex h-[34px] w-[34px] items-center justify-center rounded-full bg-white/95 shadow-md transition-transform hover:scale-110 active:scale-95">
                        <Heart
                            className={cn(
                                "w-4 h-4 transition-colors",
                                favorite ? "fill-[#FF385C] text-[#FF385C]" : "text-neutral-600"
                            )}
                        />
                    </span>
                </button>

                {images.length > 1 && (
                    <div className="absolute bottom-0 inset-x-0 z-10 flex justify-center pointer-events-none">
                        {images.map((image, i) => (
                            <button
                                key={image}
                                type="button"
                                onClick={() => setActiveSlide(i)}
                                aria-label={`Show photo ${i + 1} of ${farmhouse.name}`}
                                aria-current={activeSlide === i}
                                className="pointer-events-auto flex h-[36px] w-[28px] items-center justify-center"
                            >
                                <span
                                    className={cn(
                                        "h-2 w-2 rounded-full transition-colors",
                                        activeSlide === i ? "bg-white shadow-sm" : "bg-white/60"
                                    )}
                                />
                            </button>
                        ))}
                    </div>
                )}
            </div>

            {/* Details. Not positioned, so the title link stretches over the whole card. */}
            <div className="flex flex-1 flex-col p-4">
                <h3 className="text-base font-bold text-neutral-900 line-clamp-1 mb-1 transition-colors group-hover:text-[#FF385C]">
                    <Link
                        href={`/properties/${farmhouse.id}`}
                        className="after:absolute after:inset-0 after:z-[1] after:rounded-2xl after:content-[''] focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-inset focus-visible:after:ring-[#FF385C]"
                    >
                        {farmhouse.name}
                    </Link>
                </h3>
                <div className="flex items-center gap-1 text-neutral-500 text-sm mb-3">
                    <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span className="line-clamp-1">{farmhouse.location}</span>
                </div>

                <div className="flex flex-wrap gap-1.5 mb-4">
                    {amenities.slice(0, 3).map((amenity) => (
                        <span key={amenity} className="text-xs font-medium text-neutral-600 bg-neutral-100 px-2 py-1 rounded-full">
                            {amenity}
                        </span>
                    ))}
                    {amenities.length > 3 && (
                        <span className="text-xs font-medium text-neutral-600 bg-neutral-100 px-2 py-1 rounded-full">
                            +{amenities.length - 3}
                        </span>
                    )}
                </div>

                <div className="mt-auto flex items-center justify-between gap-3 border-t border-neutral-100 pt-3">
                    <div className="whitespace-nowrap">
                        <span className="text-lg font-bold text-neutral-900">{formatINR(farmhouse.basePrice)}</span>
                        <span className="text-xs text-neutral-500 ml-1">/ 12h</span>
                    </div>
                    <span
                        aria-hidden="true"
                        className="inline-flex h-9 items-center whitespace-nowrap rounded-full bg-[#FF385C] px-4 text-sm font-bold text-white shadow-md shadow-red-200 transition-colors group-hover:bg-[#E31C5F]"
                    >
                        View details
                    </span>
                </div>
            </div>
        </motion.article>
    );
};

const PropertyCardComponent = ({ farmhouse, index = 0, variant = "default", tabIndex }: PropertyCardProps) =>
    variant === "hero" ? (
        <HeroCard farmhouse={farmhouse} tabIndex={tabIndex} />
    ) : (
        <ListingCard farmhouse={farmhouse} index={index} />
    );

export const PropertyCard = memo(PropertyCardComponent);
export default PropertyCard;
