"use client";

import React, { useState } from "react";
import PropertyCard from "./PropertyCard";
import { Button } from "./ui/button";
import { SlidersHorizontal, Sparkles, Waves, Dog, Utensils } from "lucide-react";
import { FARMHOUSES } from "@/data/farmhouses";

export default function ListingGrid() {
    const [activeFilter, setActiveFilter] = useState("all");

    const filters = [
        { id: "all", label: "All", icon: Sparkles },
        { id: "pool", label: "With Pool", icon: Waves },
        { id: "pet", label: "Pet Friendly", icon: Dog },
        { id: "catering", label: "Catering", icon: Utensils },
    ];

    return (
        <section className="min-h-screen bg-gradient-to-b from-neutral-50 via-white to-neutral-50/50">
            {/* Filters Bar - Static, not sticky */}
            <div className="bg-white border-b border-neutral-100">
                <div className="container mx-auto px-4 md:px-8 py-4">
                    <div className="flex items-center justify-between">
                        <p className="text-neutral-500 text-sm hidden md:block">
                            <span className="font-semibold text-neutral-800">{FARMHOUSES.length}</span> properties
                        </p>
                        <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar flex-1 md:flex-none md:justify-center">
                            <Button variant="outline" size="sm" className="rounded-full border-neutral-200 bg-white hover:bg-neutral-50 flex-shrink-0 h-9 text-xs font-medium">
                                <SlidersHorizontal className="w-3.5 h-3.5 mr-1.5" />
                                Filters
                            </Button>
                            {filters.map((filter) => {
                                const Icon = filter.icon;
                                const isActive = activeFilter === filter.id;
                                return (
                                    <Button
                                        key={filter.id}
                                        variant={isActive ? "default" : "outline"}
                                        size="sm"
                                        onClick={() => setActiveFilter(filter.id)}
                                        className={`rounded-full flex-shrink-0 h-9 text-xs font-medium ${isActive
                                            ? "bg-neutral-900 text-white hover:bg-neutral-800 border-transparent"
                                            : "border-neutral-200 bg-white hover:bg-neutral-50"
                                            }`}
                                    >
                                        <Icon className="w-3.5 h-3.5 mr-1.5" />
                                        {filter.label}
                                    </Button>
                                );
                            })}
                        </div>
                        <div className="hidden md:block w-24" />
                    </div>
                </div>
            </div>

            {/* Property Grid */}
            <div className="container mx-auto px-4 md:px-8 py-8">
                <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {FARMHOUSES.map((prop, index) => (
                        <PropertyCard key={prop.id} farmhouse={prop} index={index} />
                    ))}
                </div>
                <div className="mt-12 text-center">
                    <Button size="lg" variant="outline" className="h-12 px-10 rounded-full border-2 border-neutral-900 text-neutral-900 hover:bg-neutral-900 hover:text-white font-semibold transition-all">
                        Show More Properties
                    </Button>
                </div>
            </div>
        </section>
    );
}
