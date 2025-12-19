
"use client";

import React from "react";
import { Button } from "./ui/button";
import { Check } from "lucide-react";
import { motion } from "framer-motion";

const benefits = [
    "Strict Guest Vetting (No hooligans)",
    "Fast Delisting for Bad Behavior",
    "Higher Revenue with Premium Guests",
    "Automated Booking Management",
];

const HostsSection = () => {
    return (
        <section id="for-hosts" className="py-24 bg-neutral-50">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid md:grid-cols-2 gap-16 items-center">

                    {/* Left: Copy */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5 }}
                        viewport={{ once: true }}
                        className="space-y-6"
                    >
                        <div className="text-primary font-semibold tracking-wider uppercase text-sm">For Farmhouse Owners</div>
                        <h2 className="text-3xl md:text-4xl font-bold text-foreground">
                            Good guests deserve good hosts. <br />
                            <span className="text-muted-foreground">Join the Rest Assured Partner network.</span>
                        </h2>
                        <p className="text-lg text-muted-foreground">
                            Tired of guests trashing your pool and disturbing neighbors? We verify every guest just like we verify every property.
                        </p>

                        <ul className="space-y-3 pt-4">
                            {benefits.map((benefit, i) => (
                                <li key={i} className="flex items-center gap-3">
                                    <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center shrink-0">
                                        <Check className="w-3.5 h-3.5 text-green-700" />
                                    </div>
                                    <span className="font-medium text-foreground">{benefit}</span>
                                </li>
                            ))}
                        </ul>

                        <div className="pt-6">
                            <Button size="lg" className="bg-neutral-900 text-white hover:bg-neutral-800 rounded-full px-8">
                                Become a Partner
                            </Button>
                        </div>
                    </motion.div>

                    {/* Right: Visual */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        viewport={{ once: true }}
                        className="relative h-[400px] w-full bg-white rounded-2xl shadow-xl border border-border overflow-hidden p-8 flex flex-col justify-center items-center text-center space-y-4"
                    >
                        {/* Generic placeholder design for Host App UI */}
                        <div className="w-20 h-20 bg-neutral-100 rounded-full flex items-center justify-center mb-4">
                            <span className="text-4xl">🤝</span>
                        </div>
                        <h3 className="text-2xl font-bold">Partner Dashboard</h3>
                        <p className="text-muted-foreground max-w-xs">
                            Manage bookings, view earnings, and screen guests all in one place.
                        </p>
                        <div className="w-full max-w-sm h-32 bg-neutral-50 rounded-lg mt-6 border border-dashed border-neutral-200 flex items-center justify-center text-sm text-neutral-400">
                            Graph Placeholder
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
};

export default HostsSection;
