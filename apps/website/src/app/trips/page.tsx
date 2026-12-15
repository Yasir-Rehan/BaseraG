import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Calendar } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = { title: "My Trips | Basera Stays" };

// Bookings aren't stored anywhere yet, so this page only has its empty state.
export default function TripsPage() {
    return (
        <main className="min-h-screen bg-neutral-50 font-inter">
            <Navbar />
            <div className="container mx-auto px-6 lg:px-8 pt-28 pb-16">
                <div className="flex items-center gap-4 mb-8">
                    <Link href="/" aria-label="Back to home" className="p-3 rounded-full bg-neutral-100 hover:bg-neutral-200 transition-colors">
                        <ArrowLeft className="w-5 h-5" />
                    </Link>
                    <h1 className="text-3xl font-bold text-neutral-900">My Trips</h1>
                </div>
                <div className="flex flex-col items-center justify-center py-20 text-center">
                    <div className="w-24 h-24 rounded-full bg-neutral-100 flex items-center justify-center mb-6">
                        <Calendar className="w-12 h-12 text-neutral-400" />
                    </div>
                    <h2 className="text-2xl font-bold text-neutral-900 mb-2">No trips yet</h2>
                    <p className="text-neutral-600 max-w-md mb-8">Your bookings will show up here. Find a farmhouse for your next weekend.</p>
                    <Link href="/properties" className="bg-primary text-white px-8 py-3 rounded-full font-bold hover:bg-primary/90 transition-colors">
                        View Properties
                    </Link>
                </div>
            </div>
            <Footer />
        </main>
    );
}
