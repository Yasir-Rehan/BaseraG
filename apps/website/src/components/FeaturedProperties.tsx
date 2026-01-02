"use client";

import React, { useRef } from "react";
import { motion } from "framer-motion";
import { FARMHOUSES } from "@/data/farmhouses";
import PropertyCard from "./PropertyCard";
import { ChevronLeft, ChevronRight } from "lucide-react";

const FeaturedProperties = () => {
    const scrollContainerRef = useRef<HTMLDivElement>(null);
    const [isPaused, setIsPaused] = React.useState(false);

    // Duplicate data for seamless loop (4 sets)
    const displayFarmhouses = [...FARMHOUSES, ...FARMHOUSES, ...FARMHOUSES, ...FARMHOUSES];

    React.useEffect(() => {
        const container = scrollContainerRef.current;
        if (!container) return;

        let animationFrameId: number;

        const animate = () => {
            if (!isPaused) {
                // Scroll speed: 0.5px per frame (slow)
                container.scrollLeft += 0.8;

                // Infinite Loop Reset
                // We assume uniform default width for reset calculation
                // Card min-width (280) + Gap (24) = 304px (approx)
                // Better: Measure exactly 1 set width
                const singleSetWidth = (container.scrollWidth / 4);

                if (container.scrollLeft >= singleSetWidth) {
                    // Reset to 0 (Seamless if content is identical)
                    // Subtract singleSetWidth to keep momentum remainder
                    container.scrollLeft -= singleSetWidth;
                }
            }
            animationFrameId = requestAnimationFrame(animate);
        };

        animationFrameId = requestAnimationFrame(animate);

        return () => cancelAnimationFrame(animationFrameId);
    }, [isPaused]);

    return (
        <div
            className="w-full pb-4 pt-0 mt-0 bg-transparent"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onTouchStart={() => setIsPaused(true)}
            onTouchEnd={() => setIsPaused(false)}
        >
            {/* Cards Container - Full Width, No Padding */}
            <div
                ref={scrollContainerRef}
                className="flex gap-6 overflow-x-auto pb-4 pt-4 no-scrollbar items-center px-4 md:px-0"
                style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
            >
                {displayFarmhouses.map((farmhouse, index) => (
                    <div
                        key={`${farmhouse.id}-${index}`}
                        className="flex-shrink-0 h-[320px] flex items-center" // Reduced height to 320px
                    >
                        <PropertyCard farmhouse={farmhouse} index={index} variant="hero" />
                    </div>
                ))}
            </div>
        </div>
    );
};

export default FeaturedProperties;
