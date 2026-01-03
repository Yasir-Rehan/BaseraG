
"use client";

import React from "react";
import Link from "next/link";
import { Button } from "./ui/button";
import { Check, TrendingUp } from "lucide-react";
import { motion } from "framer-motion";

const benefits = [
    "Strict Guest Vetting (No hooligans)",
    "Fast Delisting for Bad Behavior",
    "Higher Revenue with Premium Guests",
    "Automated Booking Management",
];

// Mock data for the earnings graph
const earningsData = [
    { month: "Jan", value: 35 },
    { month: "Feb", value: 45 },
    { month: "Mar", value: 40 },
    { month: "Apr", value: 55 },
    { month: "May", value: 65 },
    { month: "Jun", value: 75 },
];

const HostsSection = () => {
    const maxValue = Math.max(...earningsData.map(d => d.value));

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
                            <Link href="/host/onboarding">
                                <Button size="lg" className="bg-neutral-900 text-white hover:bg-neutral-800 rounded-full px-8">
                                    Become a Host
                                </Button>
                            </Link>
                        </div>
                    </motion.div>

                    {/* Right: Visual - Dashboard with Graph */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        viewport={{ once: true }}
                        className="relative h-[400px] w-full bg-white rounded-2xl shadow-xl border border-border overflow-hidden p-6"
                    >
                        {/* Dashboard Header */}
                        <div className="flex items-center justify-between mb-6">
                            <div>
                                <h3 className="text-lg font-bold text-neutral-900">Partner Dashboard</h3>
                                <p className="text-sm text-neutral-500">Monthly Earnings Overview</p>
                            </div>
                            <div className="flex items-center gap-2 px-3 py-1.5 bg-green-50 rounded-full">
                                <TrendingUp className="w-4 h-4 text-green-600" />
                                <span className="text-sm font-semibold text-green-700">+24%</span>
                            </div>
                        </div>

                        {/* Stats Row */}
                        <div className="grid grid-cols-3 gap-4 mb-6">
                            <div className="bg-neutral-50 rounded-xl p-3 text-center">
                                <p className="text-2xl font-bold text-neutral-900">₹2.4L</p>
                                <p className="text-xs text-neutral-500">This Month</p>
                            </div>
                            <div className="bg-neutral-50 rounded-xl p-3 text-center">
                                <p className="text-2xl font-bold text-neutral-900">18</p>
                                <p className="text-xs text-neutral-500">Bookings</p>
                            </div>
                            <div className="bg-neutral-50 rounded-xl p-3 text-center">
                                <p className="text-2xl font-bold text-neutral-900">4.9</p>
                                <p className="text-xs text-neutral-500">Avg Rating</p>
                            </div>
                        </div>

                        {/* Earnings Graph */}
                        <div className="bg-neutral-50 rounded-xl p-4 h-[140px]">
                            <div className="flex items-end justify-between h-full gap-3">
                                {earningsData.map((item, index) => {
                                    const barHeight = Math.round((item.value / maxValue) * 100);
                                    return (
                                        <div key={item.month} className="flex-1 flex flex-col items-center h-full">
                                            <div className="flex-1 w-full flex items-end justify-center">
                                                <motion.div
                                                    className="w-8 bg-gradient-to-t from-[#FF385C] to-[#FF6B8A] rounded-t-lg"
                                                    initial={{ height: 8 }}
                                                    whileInView={{ height: `${barHeight}%` }}
                                                    transition={{ duration: 0.6, delay: 0.2 + index * 0.08 }}
                                                    viewport={{ once: true }}
                                                    style={{ minHeight: '8px' }}
                                                />
                                            </div>
                                            <span className="text-[10px] font-semibold text-neutral-500 mt-2">{item.month}</span>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
};

export default HostsSection;
