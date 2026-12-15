import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function NotFound() {
    return (
        <main className="min-h-screen bg-white font-inter">
            <Navbar />
            <div className="container mx-auto px-6 pt-40 pb-32 text-center">
                <h1 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-3">We can&apos;t find that page</h1>
                <p className="text-neutral-600 mb-8">The link may be old, or the property may no longer be listed.</p>
                <Link href="/properties" className="inline-block bg-primary text-white px-8 py-3 rounded-full font-bold hover:bg-primary/90 transition-colors">
                    View Properties
                </Link>
            </div>
            <Footer />
        </main>
    );
}
