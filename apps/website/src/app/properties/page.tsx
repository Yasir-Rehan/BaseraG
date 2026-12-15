import { Suspense } from "react";
import ListingGrid from "@/components/ListingGrid";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function PropertiesPage() {
    return (
        <main className="min-h-screen bg-white">
            <Navbar />
            <div className="pt-[84px]">
                <h1 className="sr-only">Farmhouses and villas to book</h1>
                <Suspense fallback={<div className="min-h-screen" />}>
                    <ListingGrid />
                </Suspense>
            </div>
            <Footer />
        </main>
    );
}
