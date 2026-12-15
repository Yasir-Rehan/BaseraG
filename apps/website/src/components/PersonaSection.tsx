"use client";

import React from "react";
import { UserCheck } from "lucide-react";
import { motion } from "framer-motion";

const PersonaSection = () => {
    return (
        <section className="py-24 bg-neutral-50 border-t border-neutral-100">
            <div className="container mx-auto px-6 md:px-8">
                <div className="flex flex-col md:flex-row items-center gap-12 lg:gap-20">

                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        className="w-full md:w-1/2"
                    >
                        <div className="bg-neutral-200 rounded-3xl aspect-square md:aspect-[4/3] relative overflow-hidden">
                            <img
                                src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?q=80&w=1600&auto=format&fit=crop"
                                alt="Group of friends laughing together outdoors"
                                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                            />
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        className="w-full md:w-1/2 space-y-6"
                    >
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-sm text-primary font-bold tracking-wide uppercase text-xs">
                            <UserCheck className="w-4 h-4" />
                            Made for the Anxious Planner
                        </div>

                        <h2 className="text-3xl md:text-5xl font-bold leading-tight text-foreground">
                            You organize the trip. <br />
                            You collect the money. <br />
                            <span className="text-neutral-500">You fear the place will suck.</span>
                        </h2>

                        <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
                            Basera exists so you never have to face that nightmare. We do the due diligence so you can take the credit for a perfect weekend.
                        </p>
                    </motion.div>

                </div>
            </div>
        </section>
    );
};

export default PersonaSection;
