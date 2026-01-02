import ListingGrid from "@/components/ListingGrid";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function PropertiesPage() {
    return (
        <main className="min-h-screen bg-white">
            <Navbar />
            <div className="pt-[72px]">
                <ListingGrid />
            </div>
            <Footer />
        </main>
    );
}

