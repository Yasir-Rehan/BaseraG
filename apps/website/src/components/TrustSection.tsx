"use client";

import React from "react";
import { motion } from "framer-motion";

const stats = [
    { label: "Properties Verified", value: "250+" },
    { label: "Average Peace Score", value: "9.6" },
    { label: "Support Available", value: "24/7" },
    { label: "Accuracy Guarantee", value: "100%" },
];

const TrustSection = () => {
    return (
        <section className="py-24 bg-[#0F172A] text-white">
            <div className="container mx-auto px-6 md:px-8 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="max-w-3xl mx-auto mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6 font-inter">
                        Trust is not a feature. <br /> It&apos;s our product.
                    </h2>
                    <p className="text-lg text-neutral-400">
                        We don&apos;t just list farmhouses. We vet them, verify them, and stand behind them.
                    </p>
                </motion.div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-10">
                    {stats.map((stat, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ delay: i * 0.1, duration: 0.5 }}
                            viewport={{ once: true }}
                            className="flex flex-col items-center"
                        >
                            <div className="text-5xl md:text-6xl font-bold text-primary mb-2">
                                {stat.value}
                            </div>
                            <div className="text-sm md:text-base font-medium text-neutral-400 uppercase tracking-wide">
                                {stat.label}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default TrustSection;
