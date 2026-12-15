import React from "react";
import Link from "next/link";

const COLUMNS = [
    {
        title: "For Guests",
        links: [
            { label: "View Properties", href: "/properties" },
            { label: "Saved Properties", href: "/favorites" },
            { label: "My Trips", href: "/trips" },
        ],
    },
    {
        title: "For Hosts",
        links: [
            { label: "Why Host with Us", href: "/#for-hosts" },
            { label: "Become a Host", href: "/host/onboarding" },
        ],
    },
    {
        title: "Help",
        links: [
            { label: "How It Works", href: "/#how-it-works" },
            { label: "FAQ", href: "/#faq" },
        ],
    },
];

const Footer = () => {
    return (
        <footer className="bg-[#0F172A] text-white pt-16 pb-10 font-inter">
            <div className="container mx-auto px-6 md:px-8">
                <div className="grid grid-cols-2 lg:grid-cols-5 gap-x-8 gap-y-10 mb-12">
                    <div className="col-span-2 space-y-4">
                        <Link href="/" className="text-2xl font-bold tracking-tight">Basera Stays</Link>
                        <p className="text-neutral-400 leading-relaxed max-w-sm">
                            The only farmhouse booking platform with 100% video-verified listings. We visit so you don&apos;t have to worry.
                        </p>
                    </div>

                    {COLUMNS.map((column) => (
                        <div key={column.title}>
                            <h2 className="font-bold text-lg mb-2">{column.title}</h2>
                            <ul className="text-neutral-400">
                                {column.links.map((link) => (
                                    <li key={link.label}>
                                        <Link href={link.href} className="inline-block py-2 hover:text-white transition-colors">{link.label}</Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                <p className="pt-8 border-t border-white/10 text-neutral-400 text-sm text-center md:text-left">
                    © {new Date().getFullYear()} Basera Stays. Rest Assured.
                </p>
            </div>
        </footer>
    );
};

export default Footer;
