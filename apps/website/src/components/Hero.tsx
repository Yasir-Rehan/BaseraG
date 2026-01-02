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
            transition: { staggerChildren: 0.2, delayChildren: 0.1 },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
    };

    // Hero.tsx update
    return (
        <section className="relative min-h-[90vh] flex flex-col justify-start pt-28 pb-10 overflow-hidden bg-white">
            {/* Background Blobs */}
            <div className="absolute top-20 left-10 w-64 h-64 bg-[#dcfce7] rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
            <div className="absolute top-20 right-10 w-64 h-64 bg-[#FF385C]/10 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
            <div className="absolute -bottom-32 left-20 w-72 h-72 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>

            {/* Vector Decorations */}
            <div className="absolute top-1/4 left-[5%] opacity-15 hidden lg:block">
                <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="#152238" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 12h18M3 6h18M3 18h18" />
                </svg>
            </div>
            <div className="absolute bottom-1/3 right-[5%] opacity-15 hidden lg:block rotate-12">
                <svg width="50" height="50" viewBox="0 0 24 24" fill="none" stroke="#FF385C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10" />
                    <path d="m14.5 9-5 5" />
                    <path d="m9.5 9 5 5" />
                </svg>
            </div>

            {/* Main Content - Full Width */}
            <div className="w-full text-center relative z-10">
                <motion.div
                    initial="hidden"
                    animate="visible"
                    variants={containerVariants}
                    className="flex flex-col items-center max-w-5xl mx-auto px-6 mb-12"
                >
                    <motion.div variants={itemVariants} className="mb-4 -mt-5">
                        {/* Badge */}
                        <div className="bg-green-100 text-green-700 px-4 py-1.5 mt-15 -mb-4 rounded-full text-xs font-bold tracking-wide uppercase font-inter">
                            Quality Stays, Quality Memories
                        </div>
                    </motion.div>

                    <motion.h1
                        variants={itemVariants}
                        className="text-4xl mt-4 md:text-5xl lg:text-6xl tracking-tight text-[#152238] leading-[1.1] hero-heading-force"
                    >
                        Rest assured. <br />
                        <span className="text-[#152238] hero-heading-force">Destinations that don&apos;t lie.</span>
                    </motion.h1>

                    <motion.p
                        variants={itemVariants}
                        className="text-base md:text-lg mt-3 text-neutral-600 max-w-[550px] leading-relaxed mx-auto font-inter"
                    >
                        Book only the best Farmstays of Hyderabad.
                    </motion.p>

                    <motion.div
                        variants={itemVariants}
                        className="flex flex-col sm:flex-row -mb-3 items-center gap-6 mt-8 justify-center"
                    >
                        <Link href="/properties">
                            <Button className="bg-[#FF385C] text-white hover:bg-[#FF385C] rounded-full px-8 h-14 text-lg font-semibold shadow-xl shadow-red-200 hover:scale-105 hover:shadow-2xl transition-all duration-300 flex items-center gap-2 group font-inter">
                                View Properties
                                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </Button>
                        </Link>
                        <Link href="/host/onboarding">
                            <Button variant="outline" className="bg-white text-[#152238] border-2 border-neutral-100 hover:border-[#FF385C] hover:text-[#FF385C] hover:bg-white rounded-full px-8 h-14 text-lg font-semibold hover:scale-105 hover:shadow-lg transition-all duration-300 flex items-center gap-2 font-inter">
                                <Home className="w-5 h-5" />
                                Become a Host
                            </Button>
                        </Link>
                    </motion.div>
                </motion.div>

                {/* Featured Properties Section */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8, duration: 0.8 }}
                    className="mt-25 w-full bg-[#FEFCE8] border-y border-[#FEF08A]"
                >
                    <div className="w-full pt-2 pb-1 flex items-center justify-center gap-2">
                        <h3 className="text-xl hero-heading-force text-[#854D0E] tracking-tight">
                            Featured
                        </h3>
                        <div className="bg-black rounded-full p-1.5 flex items-center justify-center">
                            <Star className="w-auto h-4 text-[#FFD700] fill-[#FFD700]" />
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
