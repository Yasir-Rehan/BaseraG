"use client";

import React from "react";
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "./ui/accordion";

const faqs = [
    {
        question: "What if the farmhouse looks different from photos?",
        answer: "Our 100% Accuracy Guarantee means if the property doesn't match our verified video tour, we'll rebook you instantly or refund your money.",
    },
    {
        question: "How often are properties verified?",
        answer: "Every 30 days. We send a verified agent to inspect amenities, hygiene, and pool conditions. The 'Last Verified' date is visible on every listing.",
    },
    {
        question: "What is the Peace Score?",
        answer: "It's our proprietary rating system (out of 10) that combines verified guest reviews with our monthly audit scores for accuracy, cleanliness, and safety.",
    },
    {
        question: "Do you allow loud music/parties?",
        answer: "House rules vary by property. Check the 'Rules' section on each listing. Some allow events, while others are strictly for quiet family getaways.",
    },
    {
        question: "What's your cancellation policy?",
        answer: "We offer flexible cancellation up to 48 hours before check-in for a full refund. Specific terms are listed at booking.",
    },
];

const FAQSection = () => {
    return (
        <section id="faq" className="py-24 bg-muted/30">
            <div className="container mx-auto px-6 md:px-8 max-w-3xl">
                <h2 className="text-3xl md:text-5xl font-bold text-center mb-12 tracking-tight">
                    Common Concerns
                </h2>
                <Accordion type="single" collapsible className="w-full space-y-4">
                    {faqs.map((faq, index) => (
                        <AccordionItem key={index} value={`item-${index}`} className="bg-white border rounded-xl px-4 shadow-sm">
                            <AccordionTrigger className="text-left text-base md:text-lg gap-4 font-medium py-4 px-2 hover:no-underline hover:text-primary">
                                {faq.question}
                            </AccordionTrigger>
                            <AccordionContent className="text-muted-foreground px-2 pb-4 leading-relaxed">
                                {faq.answer}
                            </AccordionContent>
                        </AccordionItem>
                    ))}
                </Accordion>
            </div>
        </section>
    );
};

export default FAQSection;
