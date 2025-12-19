
"use client";

import React from "react";
import Link from "next/link";
import { Button } from "./ui/button";
import { MoveRight, ShieldCheck, PlayCircle, Phone, Star, MapPin, ContrastIcon, FileText } from "lucide-react";
import { motion } from "framer-motion";
import HeroImageSlider from "./HeroImageSlider";

const Hero = () => {
    // Animation variants (kept same)
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.2, delayChildren: 0.1 }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
    };

    return (
        <section className="relative min-h-screen flex items-center pt-20 pb-12 overflow-hidden bg-white">
            <div className="container mx-auto px-6 lg:px-8">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">

                    {/* Text Content */}
                    <motion.div
                        initial="hidden"
                        animate="visible"
                        variants={containerVariants}
                        className="space-y-8"
                    >
                        <motion.div variants={itemVariants}>
                            <span className="inline-flex items-center rounded-full bg-green-100 px-4 py-1.5 text-sm font-bold text-green-700 uppercase tracking-wide">
                                Quality Stays, Quality Memories.
                            </span>
                        </motion.div>

                        <motion.h1
                            variants={itemVariants}
                            className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-neutral-900 leading-[1.1]"
                        >
                            Rest Assured. <br />
                            <span className="text-neutral-500">Getaway Stays that don't lie.</span>
                        </motion.h1>

                        <motion.p
                            variants={itemVariants}
                            className="text-lg md:text-xl text-neutral-600 max-w-[600px] leading-relaxed"
                        >
                            Regular checks. Clear rules. On-call support. <br /><strong className="text-neutral-900">Zero catfish listings.</strong>
                        </motion.p>

                        <motion.div
                            variants={itemVariants}
                            className="flex flex-col sm:flex-row gap-4 pt-4"
                        >
                            <Link href="/properties">
                                <motion.button
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    className="bg-primary text-white h-14 px-8 text-lg rounded-xl font-semibold shadow-xl hover:shadow-2xl transition-all duration-300"
                                >
                                    View Properties
                                </motion.button>
                            </Link>
                            <Link href="/host/onboarding">
                                <Button size="lg" variant="outline" className="h-14 px-8 text-lg rounded-xl border-2 hover:bg-neutral-50 group">
                                    Become a Host
                                    <MoveRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                                </Button>
                            </Link>
                        </motion.div>

                        {/* Trust Indicators */}
                        <motion.div
                            variants={itemVariants}
                            className="pt-8 flex flex-wrap items-center gap-6 text-sm font-medium text-neutral-500"
                        >
                            <div className="flex items-center gap-2">
                                <ShieldCheck className="w-5 h-5 text-green-600" />
                                <span>Regular Checks</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <FileText className="w-5 h-5 text-primary" />
                                <span>Clear Rules</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Phone className="w-5 h-5 text-primary" />
                                <span>On-Call Support</span>
                            </div>
                        </motion.div>
                    </motion.div>

                    {/* Hero Image Slider */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
                        className="relative hidden lg:block"
                    >
                        <motion.div
                            whileHover={{ y: -5, scale: 1.02, boxShadow: "0 30px 60px -15px rgba(0, 0, 0, 0.3)" }}
                            transition={{ duration: 0.5, ease: "easeOut" }}
                            className="relative rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white aspect-[4/3] cursor-pointer"
                        >
                            <HeroImageSlider />

                            {/* Floating Tags - Keep these overlaying the slider */}
                            <div className="absolute top-6 left-6 inline-flex items-center gap-2 bg-white/95 backdrop-blur-md px-4 py-2 rounded-full shadow-lg z-10">
                                <ShieldCheck className="w-4 h-4 text-green-600" />
                                <span className="text-sm font-bold text-green-700">Verified Dec 2025</span>
                            </div>



                            <div className="absolute top-6 right-6 bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-full shadow-lg flex items-center gap-1 z-10">
                                <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                                <span className="font-bold text-neutral-900">4.9 Peace Score</span>
                            </div>
                        </motion.div>

                        {/* Decorative Element Behind */}
                        <div className="absolute -z-10 top-10 -right-10 w-full h-full bg-primary/5 rounded-[2rem]"></div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
};

export default Hero;
