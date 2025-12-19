
"use client";

import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { ImageOff, HelpCircle, Users } from "lucide-react";
import { motion } from "framer-motion";

const problems = [
    {
        icon: ImageOff,
        title: "Catfish Listings",
        description: "Photos show a sparkling pool; reality is a plastic tub in a mud pit.",
    },
    {
        icon: HelpCircle,
        title: "Uncertainty Chaos",
        description: "Endless calls to confirm amenities, unclear rules, and rude owners.",
    },
    {
        icon: Users,
        title: "Social Risk",
        description: "You planned the trip. If the place sucks, you're the villain.",
    },
];

const ProblemSection = () => {
    return (
        <section className="py-24 bg-muted/30">
            <div className="container mx-auto px-4 md:px-6">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <h2 className="text-3xl font-bold tracking-tight mb-4">Why booking a farmhouse <br /> feels like gambling.</h2>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {problems.map((prob, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            viewport={{ once: true }}
                        >
                            <Card className="h-full border-none shadow-sm hover:shadow-md bg-white">
                                <CardHeader>
                                    <div className="w-12 h-12 rounded-full bg-red-50 flex items-center justify-center mb-4">
                                        <prob.icon className="w-6 h-6 text-primary" />
                                    </div>
                                    <CardTitle className="text-xl">{prob.title}</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-muted-foreground leading-relaxed">
                                        {prob.description}
                                    </p>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ProblemSection;
