"use client";

import React, { useEffect, useRef } from "react";
import { FARMHOUSES } from "@/data/farmhouses";
import PropertyCard from "./PropertyCard";

const SETS = 3;
const SPEED = 45; // px per second
const TOUCH_RESUME_DELAY = 2500; // let a swipe settle before drifting again

const FeaturedProperties = () => {
    const scrollerRef = useRef<HTMLDivElement>(null);
    const hovered = useRef(false);
    const focused = useRef(false);
    const touchedUntil = useRef(0);

    useEffect(() => {
        const scroller = scrollerRef.current;
        if (!scroller) return;

        const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
        let frame = 0;
        let last = performance.now();
        // scrollLeft can round to whole pixels, so the fractional position is kept here.
        let position = scroller.scrollLeft;

        const tick = (now: number) => {
            const elapsed = Math.min(now - last, 100);
            last = now;

            const paused =
                hovered.current || focused.current || now < touchedUntil.current || reducedMotion.matches;

            if (!paused) {
                // Pick up from wherever the visitor scrolled to.
                if (Math.abs(scroller.scrollLeft - position) > 2) position = scroller.scrollLeft;

                const first = scroller.children[0] as HTMLElement;
                const nextSet = scroller.children[FARMHOUSES.length] as HTMLElement;
                const setWidth = nextSet.offsetLeft - first.offsetLeft;

                position += (SPEED * elapsed) / 1000;
                if (setWidth > 0 && position >= setWidth) position -= setWidth;
                scroller.scrollLeft = position;
            }
            frame = requestAnimationFrame(tick);
        };

        frame = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(frame);
    }, []);

    return (
        <div
            ref={scrollerRef}
            className="flex gap-4 sm:gap-6 overflow-x-auto px-4 py-4 no-scrollbar"
            style={{ scrollbarWidth: "none" }}
            onPointerEnter={(e) => { if (e.pointerType === "mouse") hovered.current = true; }}
            onPointerLeave={() => { hovered.current = false; }}
            onTouchStart={() => { touchedUntil.current = Infinity; }}
            onTouchEnd={() => { touchedUntil.current = performance.now() + TOUCH_RESUME_DELAY; }}
            onTouchCancel={() => { touchedUntil.current = performance.now() + TOUCH_RESUME_DELAY; }}
            onFocus={() => { focused.current = true; }}
            onBlur={() => { focused.current = false; }}
        >
            {Array.from({ length: SETS }, (_, set) =>
                FARMHOUSES.map((farmhouse) => (
                    // Copies stay clickable but are hidden from screen readers and the tab order.
                    <div
                        key={`${set}-${farmhouse.id}`}
                        className="h-[300px] sm:h-[340px] flex-shrink-0"
                        aria-hidden={set > 0 || undefined}
                    >
                        <PropertyCard farmhouse={farmhouse} variant="hero" tabIndex={set > 0 ? -1 : undefined} />
                    </div>
                ))
            )}
        </div>
    );
};

export default FeaturedProperties;
