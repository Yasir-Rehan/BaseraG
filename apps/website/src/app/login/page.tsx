"use client";

import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { MoveLeft, Facebook } from "lucide-react";
import { motion } from "framer-motion";

export default function LoginPage() {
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
                        <h1 className="text-3xl font-bold text-neutral-900 tracking-tight">Log in</h1>
                        <p className="text-neutral-500 mt-2">Enter your details to access your account.</p>
                    </div>

                    <div className="space-y-4">
                        <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className="w-full h-12 rounded-xl border border-neutral-300 flex items-center justify-center gap-3 hover:bg-neutral-50 transition-colors font-medium text-neutral-700"
                        >
                            <img src="https://www.svgrepo.com/show/475656/google-color.svg" className="w-5 h-5" alt="Google" />
                            Continue with Google
                        </motion.button>
                        <motion.button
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

                    <form className="space-y-4">
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                            className="space-y-2"
                        >
                            <label className="text-sm font-medium text-neutral-700">Email address</label>
                            <input type="email" placeholder="name@example.com" className="w-full h-12 px-4 rounded-xl border border-neutral-300 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all" />
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4 }}
                            className="space-y-2"
                        >
                            <div className="flex justify-between">
                                <label className="text-sm font-medium text-neutral-700">Password</label>
                                <a href="#" className="text-sm font-medium text-primary hover:underline">Forgot password?</a>
                            </div>
                            <input type="password" placeholder="••••••••" className="w-full h-12 px-4 rounded-xl border border-neutral-300 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all" />
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.5 }}
                        >
                            <Button className="w-full h-12 text-base font-bold rounded-xl bg-primary hover:bg-primary/90 mt-2 shadow-lg hover:shadow-xl transition-all">
                                Log in
                            </Button>
                        </motion.div>
                    </form>

                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.6 }}
                        className="text-center text-neutral-500 text-sm"
                    >
                        Don't have an account? <Link href="/signup" className="font-bold text-neutral-900 hover:underline">Sign up</Link>
                    </motion.p>
                </motion.div>
            </motion.div>
        </main>
    );
}
