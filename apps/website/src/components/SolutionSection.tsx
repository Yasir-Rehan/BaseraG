
"use client";

import React from "react";
import { CheckCircle2, Video, FileText, Smartphone } from "lucide-react";
import { motion } from "framer-motion";

const steps = [
    {
        icon: CheckCircle2,
        title: "Monthly Verification",
        description: "Every farmhouse inspected. We check pools, hygiene, and amenities monthly. See exact date verified.",
    },
    {
        icon: Video,
        title: "Uncut Video Tours",
        description: "Full property walkthroughs. No photo tricks, no wide-angle lies. See it as it is.",
    },
    {
        icon: FileText,
        title: "Clear Rules Upfront",
        description: "Check-in times, guest limits, housekeeping rules, and all costs stated clearly before you pay.",
    },
    {
        icon: Smartphone,
        title: "On-Call Support",
        description: "Rest Assured Hotline during your stay. If something goes wrong, we are one call away.",
    },
];

const SolutionSection = () => {
    return (
        <section id="how-it-works" className="py-24 bg-white">
            <div className="container mx-auto px-6 md:px-8">
                <div className="mb-20 max-w-2xl text-center md:text-left">
                    <span className="text-primary font-bold tracking-widest uppercase text-sm font-inter">How Basera Works</span>
                    <h2 className="text-4xl md:text-5xl font-bold mt-3 text-foreground font-inter">The cure for booking anxiety.</h2>
                </div>

                <div className="grid md:grid-cols-4 gap-x-8 gap-y-12 relative">
                    {/* Connecting Line (Desktop) */}
                    <div className="hidden md:block absolute top-10 left-0 w-full h-0.5 bg-neutral-100 -z-10" />

                    {steps.map((step, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.15, duration: 0.5 }}
                            viewport={{ once: true }}
                            className="relative bg-white pt-4 md:pt-0 pr-4"
                        >
                            {/* Large Number */}
                            <div className="text-6xl font-bold text-neutral-100 mb-4 select-none">
                                0{index + 1}
                            </div>

                            <div className="mb-4 text-primary bg-primary-light w-12 h-12 rounded-xl flex items-center justify-center">
                                <step.icon className="w-6 h-6" />
                            </div>

                            <h3 className="text-xl font-bold mb-3 text-foreground">
                                {step.title}
                            </h3>
                            <p className="text-muted-foreground leading-relaxed text-base">
                                {step.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default SolutionSection;
