import type { Farmhouse } from "@/data/farmhouses";

/** Flat guest fee, shown on both the property page and at checkout. */
export const SERVICE_FEE = 500;

export const DURATIONS = [12, 24, 36, 48] as const;

export const FILTERS = [
    { id: "all", label: "All" },
    { id: "pool", label: "With Pool" },
    { id: "pet", label: "Pet Friendly" },
    { id: "catering", label: "Catering" },
] as const;

const FILTER_PATTERNS: Record<string, RegExp> = {
    pool: /pool/i,
    pet: /\bpets?\b/i,
    catering: /cater|breakfast|food/i,
};

/** Ratings are stored out of 5; the Peace Score is shown out of 10. */
export const peaceScore = (rating: number) => Math.min(10, rating * 2).toFixed(1);

export const formatINR = (amount: number) => `₹${Math.round(amount).toLocaleString("en-IN")}`;

export const stayPrice = (farmhouse: Farmhouse, hours: number) => (farmhouse.basePrice / 12) * hours;

export const searchListings = (listings: Farmhouse[], query: string, filter: string) => {
    const q = query.trim().toLowerCase();
    const pattern = FILTER_PATTERNS[filter];
    return listings.filter(
        (f) =>
            (!q || `${f.name} ${f.location}`.toLowerCase().includes(q)) &&
            (!pattern || f.amenities.some((a) => pattern.test(a)))
    );
};
