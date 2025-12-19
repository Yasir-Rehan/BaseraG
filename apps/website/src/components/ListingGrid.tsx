"use client";

import React from "react";
import PropertyCard from "./PropertyCard";
import { Button } from "./ui/button";
import { SlidersHorizontal } from "lucide-react";
import { FARMHOUSES } from "@/data/farmhouses";

const ListingGrid = () => {
    return (
        <section id="farmhouses" className="py-24 bg-muted/50">
            <div className="container mx-auto px-6 md:px-8">

                <div className="flex flex-col md:flex-row justify-between items-end mb-10 gap-6">
                    <div>
                        <h2 className="text-4xl font-bold tracking-tight mb-2">Featured Farmhouses in Hyderabad</h2>
                        <p className="text-muted-foreground text-lg">Browse properties that have cleared our inspection.</p>
                    </div>

                    {/* Filters Bar */}
                    <div className="flex flex-wrap gap-3">
                        <Button variant="outline" size="sm" className="rounded-full border-border bg-white hover:bg-neutral-50 hover:border-neutral-300">
                            <SlidersHorizontal className="w-4 h-4 mr-2" /> All Filters
                        </Button>
                        <Button variant="secondary" size="sm" className="rounded-full bg-black text-white hover:bg-black/90">
                            All
                        </Button>
                        <Button variant="outline" size="sm" className="rounded-full border-border bg-white hover:bg-neutral-50 hover:border-neutral-300">
                            With Pool
                        </Button>
                        <Button variant="outline" size="sm" className="rounded-full border-border bg-white hover:bg-neutral-50 hover:border-neutral-300">
                            Pet Friendly
                        </Button>
                        <Button variant="outline" size="sm" className="rounded-full border-border bg-white hover:bg-neutral-50 hover:border-neutral-300">
                            Under ₹7,000
                        </Button>
                    </div>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {FARMHOUSES.map((prop, index) => (
                        <PropertyCard key={prop.id} farmhouse={prop} index={index} />
                    ))}
                </div>

                <div className="mt-12 text-center">
                    <Button size="lg" className="h-12 px-8 rounded-full bg-white border border-neutral-200 text-foreground hover:bg-neutral-50 hover:border-neutral-300 shadow-sm text-base font-semibold">
                        View All Properties
                    </Button>
                </div>

            </div>
        </section>
    );
};

export default ListingGrid;
