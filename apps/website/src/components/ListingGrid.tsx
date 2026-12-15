"use client";

import React from "react";
import { useRouter, useSearchParams } from "next/navigation";
import PropertyCard from "./PropertyCard";
import { Button } from "./ui/button";
import { Dog, SearchX, Sparkles, Utensils, Waves, X } from "lucide-react";
import { FARMHOUSES } from "@/data/farmhouses";
import { FILTERS, searchListings } from "@/lib/listing";
import { cn } from "@/lib/utils";

const FILTER_ICONS = { all: Sparkles, pool: Waves, pet: Dog, catering: Utensils };

export default function ListingGrid() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const query = (searchParams.get("q") ?? "").trim();
    const filterParam = searchParams.get("filter");
    const activeFilter = FILTERS.find((f) => f.id === filterParam)?.id ?? "all";
    const results = searchListings(FARMHOUSES, query, activeFilter);

    const update = (next: { q?: string; filter?: string }) => {
        const params = new URLSearchParams(searchParams.toString());
        for (const [key, value] of Object.entries(next)) {
            if (value && value !== "all") params.set(key, value);
            else params.delete(key);
        }
        const qs = params.toString();
        router.replace(qs ? `/properties?${qs}` : "/properties", { scroll: false });
    };

    return (
        <section className="min-h-[70vh] bg-neutral-50">
            <div className="bg-white border-b border-neutral-100">
                <div className="container mx-auto px-4 md:px-8 py-4 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0 text-sm text-neutral-600">
                        <p aria-live="polite" className="truncate">
                            <span className="font-semibold text-neutral-900">{results.length}</span>{" "}
                            {results.length === 1 ? "property" : "properties"}
                            {query && <> for &ldquo;{query}&rdquo;</>}
                        </p>
                        {query && (
                            <button
                                type="button"
                                onClick={() => update({ q: "" })}
                                className="inline-flex items-center gap-1 py-1 shrink-0 font-medium text-neutral-900 underline underline-offset-2"
                            >
                                <X className="w-3.5 h-3.5" /> Clear
                            </button>
                        )}
                    </div>
                    <div role="group" aria-label="Filter properties" className="flex items-center gap-2 overflow-x-auto no-scrollbar -mx-4 px-4 py-1 md:mx-0 md:px-1">
                        {FILTERS.map((filter) => {
                            const Icon = FILTER_ICONS[filter.id];
                            const isActive = activeFilter === filter.id;
                            return (
                                <Button
                                    key={filter.id}
                                    variant="outline"
                                    size="sm"
                                    aria-pressed={isActive}
                                    onClick={() => update({ filter: filter.id })}
                                    className={cn(
                                        "rounded-full flex-shrink-0 h-10 px-4 text-sm",
                                        isActive
                                            ? "bg-neutral-900 text-white border-neutral-900 hover:bg-neutral-800 hover:text-white"
                                            : "border-neutral-200 bg-white text-neutral-700 hover:bg-neutral-50"
                                    )}
                                >
                                    <Icon className="w-4 h-4 mr-1.5" />
                                    {filter.label}
                                </Button>
                            );
                        })}
                    </div>
                </div>
            </div>

            <div className="container mx-auto px-4 md:px-8 py-8">
                {results.length > 0 ? (
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {results.map((prop, index) => (
                            <PropertyCard key={prop.id} farmhouse={prop} index={index} />
                        ))}
                    </div>
                ) : (
                    <div className="flex flex-col items-center text-center py-20">
                        <SearchX className="w-10 h-10 text-neutral-400 mb-5" />
                        <h2 className="text-2xl font-bold text-neutral-900 mb-2">No properties match your search</h2>
                        <p className="text-neutral-600 max-w-md mb-8">Try another destination or remove the filter to see every stay.</p>
                        <Button
                            onClick={() => update({ q: "", filter: "" })}
                            className="bg-[#FF385C] hover:bg-[#E31C5F] text-white rounded-full h-12 px-8 font-bold"
                        >
                            Clear search
                        </Button>
                    </div>
                )}
            </div>
        </section>
    );
}
