"use client";

import React from "react";
import Link from "next/link";
import { Button } from "./ui/button";
import { ArrowRight, Home, Star } from "lucide-react";
import { motion } from "framer-motion";
import FeaturedProperties from "./FeaturedProperties";

const Hero = () => {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.08, delayChildren: 0.1 },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
    };

    return (
        <section className="relative flex flex-col justify-start pt-32 overflow-hidden bg-white">
            {/* Background Blobs */}
            <div className="absolute top-20 left-10 w-64 h-64 bg-[#dcfce7] rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
            <div className="absolute top-20 right-10 w-64 h-64 bg-[#FF385C]/10 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
            <div className="absolute -bottom-32 left-20 w-72 h-72 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>

            {/* Main Content - Full Width */}
            <div className="w-full text-center relative z-10">
                <motion.div
                    initial="hidden"
                    animate="visible"
                    variants={containerVariants}
                    className="flex flex-col items-center max-w-5xl mx-auto px-6 mb-12"
                >
                    <motion.div variants={itemVariants} className="mb-5">
                        {/* Badge */}
                        <div className="bg-green-100 text-green-700 px-4 py-1.5 rounded-full text-xs font-bold tracking-wide uppercase font-inter">
                            Quality Stays, Quality Memories
                        </div>
                    </motion.div>

                    <motion.h1
                        variants={itemVariants}
                        className="text-4xl text-balance md:text-5xl lg:text-6xl tracking-tight text-[#152238] leading-[1.1] hero-heading-force"
                    >
                        Rest assured. <br />
                        <span className="text-[#152238] hero-heading-force">Destinations that don&apos;t lie.</span>
                    </motion.h1>

                    <motion.p
                        variants={itemVariants}
                        className="text-base md:text-lg mt-3 text-neutral-600 max-w-[550px] leading-relaxed mx-auto font-inter"
                    >
                        Book only the best farmstays of Hyderabad.
                    </motion.p>

                    <motion.div
                        variants={itemVariants}
                        className="flex flex-col sm:flex-row items-center gap-4 mt-8 justify-center"
                    >
                        <Button asChild className="bg-[#FF385C] text-white hover:bg-[#FF385C]/90 rounded-full px-8 h-14 text-lg font-semibold shadow-xl shadow-red-200 hover:scale-105 hover:shadow-2xl transition-all duration-300 flex items-center gap-2 group font-inter">
                            <Link href="/properties">
                                View Properties
                                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </Link>
                        </Button>
                        <Button asChild variant="outline" className="bg-white text-[#152238] border-2 border-neutral-100 hover:border-[#FF385C] hover:text-[#FF385C] hover:bg-white rounded-full px-8 h-14 text-lg font-semibold hover:scale-105 hover:shadow-lg transition-all duration-300 flex items-center gap-2 font-inter">
                            <Link href="/host/onboarding">
                                <Home className="w-5 h-5" />
                                Become a Host
                            </Link>
                        </Button>
                    </motion.div>
                </motion.div>

                {/* Featured Properties Section */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.6 }}
                    className="mt-4 w-full bg-[#FEFCE8] border-y border-[#FEF08A]"
                >
                    <div className="w-full pt-6 pb-1 flex items-center justify-center gap-2">
                        <h2 className="text-2xl hero-heading-force text-[#854D0E] tracking-tight">
                            Featured
                        </h2>
                        <div className="bg-black rounded-full p-1.5 flex items-center justify-center">
                            <Star className="w-4 h-4 text-[#FFD700] fill-[#FFD700]" />
                        </div>
                    </div>
                    <div className="pb-8">
                        <FeaturedProperties />
                    </div>
                </motion.div>

            </div>
        </section>
    );
};

export default Hero;
