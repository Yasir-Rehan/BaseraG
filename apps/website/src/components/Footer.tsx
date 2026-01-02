import React from "react";
import Link from "next/link";
import { Facebook, Instagram, Twitter, Linkedin } from "lucide-react";

const Footer = () => {
    return (
        <footer className="bg-[#0F172A] text-white pt-20 pb-10 border-t border-white/10 font-inter">
            <div className="container mx-auto px-6 md:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-12 mb-16">

                    {/* Brand */}
                    <div className="lg:col-span-2 space-y-6">
                        <Link href="/" className="flex items-center gap-2">
                            <span className="text-2xl font-bold tracking-tight">Basera Stays</span>
                        </Link>
                        <p className="text-neutral-400 leading-relaxed max-w-sm">
                            The only farmhouse booking platform with 100% video-verified listings. We visit so you don't have to worry.
                        </p>
                        <div className="flex gap-4">
                            {[Facebook, Instagram, Twitter, Linkedin].map((Icon, i) => (
                                <a key={i} href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors">
                                    <Icon className="w-5 h-5" />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Links */}
                    <div className="lg:col-span-1 space-y-4">
                        <h4 className="font-bold text-lg">Company</h4>
                        <ul className="space-y-2 text-neutral-400">
                            <li><Link href="#" className="hover:text-white">About Us</Link></li>
                            <li><Link href="#" className="hover:text-white">Careers</Link></li>
                            <li><Link href="#" className="hover:text-white">Press</Link></li>
                        </ul>
                    </div>

                    <div className="lg:col-span-1 space-y-4">
                        <h4 className="font-bold text-lg">For Guests</h4>
                        <ul className="space-y-2 text-neutral-400">
                            <li><Link href="#" className="hover:text-white">Browsing</Link></li>
                            <li><Link href="#" className="hover:text-white">Trust & Safety</Link></li>
                            <li><Link href="#" className="hover:text-white">Guest Refund</Link></li>
                        </ul>
                    </div>

                    <div className="lg:col-span-1 space-y-4">
                        <h4 className="font-bold text-lg">For Hosts</h4>
                        <ul className="space-y-2 text-neutral-400">
                            <li><Link href="#" className="hover:text-white">List Property</Link></li>
                            <li><Link href="#" className="hover:text-white">Partner Program</Link></li>
                            <li><Link href="#" className="hover:text-white">Resources</Link></li>
                        </ul>
                    </div>

                    <div className="lg:col-span-1 space-y-4">
                        <h4 className="font-bold text-lg">Support</h4>
                        <ul className="space-y-2 text-neutral-400">
                            <li><Link href="#" className="hover:text-white">Help Center</Link></li>
                            <li><Link href="#" className="hover:text-white">Contact Us</Link></li>
                            <li><Link href="#" className="hover:text-white">Report Issue</Link></li>
                        </ul>
                    </div>

                </div>

                <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-neutral-500 text-sm">
                    <p>© 2025 Basera Stays. Rest Assured.</p>
                    <div className="flex gap-6">
                        <Link href="#" className="hover:text-white">Privacy</Link>
                        <Link href="#" className="hover:text-white">Terms</Link>
                        <Link href="#" className="hover:text-white">Sitemap</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
