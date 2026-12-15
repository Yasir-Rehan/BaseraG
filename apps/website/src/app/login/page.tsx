"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { MoveLeft, Facebook } from "lucide-react";
import { motion } from "framer-motion";

export default function LoginPage() {
    // No auth provider is connected yet, so every sign-in route says so.
    const [unavailable, setUnavailable] = useState(false);
    return (
        <main className="min-h-screen bg-white font-inter flex p-4">

            {/* Left Side: Image (Rounded Rect) */}
            <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="hidden lg:block w-1/2 relative bg-neutral-100 rounded-[2rem] overflow-hidden"
            >
                <img
                    src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80&w=1600"
                    alt="Luxury Interior"
                    className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/20" />
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="absolute bottom-12 left-12 text-white max-w-md"
                >
                    <h2 className="text-4xl font-bold mb-4 leading-tight">Welcome back to your second home.</h2>
                    <p className="text-lg opacity-90">Experience the luxury of privacy and the warmth of hospitality.</p>
                </motion.div>

                {/* Logo top left */}
                <Link href="/" className="absolute top-8 left-12 block">
                    <img src="/logo white.png" alt="Basera Logo" className="h-14 w-auto object-contain" />
                </Link>
            </motion.div>

            {/* Right Side: Form */}
            <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="w-full lg:w-1/2 flex flex-col justify-center items-center p-8 relative"
            >
                <Link href="/" className="absolute top-8 left-8 lg:hidden flex items-center gap-2 text-neutral-500 hover:text-neutral-900 transition-colors">
                    <MoveLeft className="w-5 h-5" /> Back
                </Link>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="w-full max-w-sm space-y-8"
                >
                    <div className="text-center lg:text-left">
                        <h1 className="text-3xl font-bold text-neutral-900 tracking-tight">Sign in</h1>
                        <p className="text-neutral-500 mt-2">Enter your details to access your account.</p>
                    </div>

                    <div className="space-y-4">
                        <motion.button
                            type="button"
                            onClick={() => setUnavailable(true)}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className="w-full h-12 rounded-xl border border-neutral-300 flex items-center justify-center gap-3 hover:bg-neutral-50 transition-colors font-medium text-neutral-700"
                        >
                            <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true">
                                <path fill="#4285F4" d="M22.6 12.2c0-.8-.1-1.5-.2-2.2H12v4.3h5.9a5 5 0 0 1-2.2 3.3v2.8h3.6c2.1-1.9 3.3-4.8 3.3-8.2z" />
                                <path fill="#34A853" d="M12 23c3 0 5.5-1 7.3-2.6l-3.6-2.8c-1 .7-2.2 1.1-3.7 1.1-2.9 0-5.3-1.9-6.2-4.5H2.2V17A11 11 0 0 0 12 23z" />
                                <path fill="#FBBC05" d="M5.8 14.2a6.6 6.6 0 0 1 0-4.3V7H2.2a11 11 0 0 0 0 10l3.6-2.8z" />
                                <path fill="#EA4335" d="M12 5.4c1.6 0 3.1.6 4.2 1.6l3.2-3.1A11 11 0 0 0 2.2 7l3.6 2.8C6.7 7.2 9.1 5.4 12 5.4z" />
                            </svg>
                            Continue with Google
                        </motion.button>
                        <motion.button
                            type="button"
                            onClick={() => setUnavailable(true)}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className="w-full h-12 rounded-xl border border-neutral-300 flex items-center justify-center gap-3 hover:bg-neutral-50 transition-colors font-medium text-neutral-700"
                        >
                            <Facebook className="w-5 h-5 text-blue-600" />
                            Continue with Facebook
                        </motion.button>
                    </div>

                    <div className="relative">
                        <div className="absolute inset-0 flex items-center"><span className="w-full border-t border-neutral-200"></span></div>
                        <div className="relative flex justify-center text-xs uppercase"><span className="bg-white px-2 text-neutral-500">Or continue with email</span></div>
                    </div>

                    <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setUnavailable(true); }}>
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                            className="space-y-2"
                        >
                            <label htmlFor="email" className="text-sm font-medium text-neutral-700">Email address</label>
                            <input id="email" type="email" autoComplete="email" required placeholder="name@example.com" className="w-full h-12 px-4 rounded-xl border border-neutral-300 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all" />
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4 }}
                            className="space-y-2"
                        >
                            <div className="flex justify-between">
                                <label htmlFor="password" className="text-sm font-medium text-neutral-700">Password</label>
                            </div>
                            <input id="password" type="password" autoComplete="current-password" required placeholder="••••••••" className="w-full h-12 px-4 rounded-xl border border-neutral-300 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all" />
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.5 }}
                        >
                            <Button className="w-full h-12 text-base font-bold rounded-full bg-primary hover:bg-primary/90 mt-2 shadow-lg hover:shadow-xl transition-all">
                                Sign in
                            </Button>
                        </motion.div>
                    </form>

                    {unavailable && (
                        <p role="status" className="rounded-xl bg-primary-light p-4 text-sm text-neutral-800">
                            Sign-in isn&apos;t available yet. You can still <Link href="/properties" className="font-bold underline">browse properties</Link> and save favourites on this device.
                        </p>
                    )}
                </motion.div>
            </motion.div>
        </main>
    );
}
