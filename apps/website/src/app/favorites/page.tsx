"use client";

import React from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useFavorites } from "@/context/FavoritesContext";
import { FARMHOUSES } from "@/data/farmhouses";
import PropertyCard from "@/components/PropertyCard";
import { Heart, ArrowLeft } from "lucide-react";
import { motion } from "framer-motion";

export default function FavoritesPage() {
    const { favorites } = useFavorites();
    const favoriteProperties = FARMHOUSES.filter(f => favorites.includes(f.id));

    return (
        <main className="min-h-screen bg-neutral-50 font-inter">
            <Navbar />

            <div className="container mx-auto px-6 lg:px-8 pt-28 pb-16">
                {/* Header */}
                <div className="flex items-center gap-4 mb-8">
                    <Link href="/" aria-label="Back to home" className="p-3 rounded-full bg-neutral-100 hover:bg-neutral-200 transition-colors">
                        <ArrowLeft className="w-5 h-5" />
                    </Link>
                    <h1 className="text-3xl font-bold text-neutral-900">Saved Properties</h1>
                </div>

                {favoriteProperties.length > 0 ? (
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {favoriteProperties.map((farmhouse, idx) => (
                            <PropertyCard key={farmhouse.id} farmhouse={farmhouse} index={idx} />
                        ))}
                    </div>
                ) : (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex flex-col items-center justify-center py-20 text-center"
                    >
                        <div className="w-24 h-24 rounded-full bg-neutral-100 flex items-center justify-center mb-6">
                            <Heart className="w-12 h-12 text-neutral-300" />
                        </div>
                        <h2 className="text-2xl font-bold text-neutral-900 mb-2">No saved properties yet</h2>
                        <p className="text-neutral-600 max-w-md mb-8">
                            Start exploring and tap the heart icon on properties you love to save them here.
                        </p>
                        <Link
                            href="/properties"
                            className="bg-primary text-white px-8 py-3 rounded-full font-bold hover:bg-primary/90 transition-colors"
                        >
                            View Properties
                        </Link>
                    </motion.div>
                )}
            </div>

            <Footer />
        </main>
    );
}
