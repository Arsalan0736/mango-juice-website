"use client";

import { useState, useEffect } from "react";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import Link from "next/link";

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const { scrollY } = useScroll();

    useMotionValueEvent(scrollY, "change", (latest) => {
        if (latest > 50) {
            setIsScrolled(true);
        } else {
            setIsScrolled(false);
        }
    });

    return (
        <motion.nav
            className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 transition-all duration-300 ${isScrolled
                ? "bg-white/10 backdrop-blur-xl border-b border-white/20"
                : "bg-transparent border-b border-transparent"
                }`}
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5 }}
        >
            <div className="flex items-center gap-2">
                <svg
                    width="32"
                    height="32"
                    viewBox="0 0 32 32"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="text-orange-500"
                >
                    <path
                        d="M8 2L4 14H12L10 26L26 10H16L20 2L8 2Z"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="drop-shadow-[0_0_10px_rgba(249,115,22,0.5)]"
                    />
                </svg>
                <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-orange-500 to-pink-500">
                    Mango juice
                </span>
            </div>

            <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-800 dark:text-white">
                <Link href="#" className="hover:text-orange-500 transition-colors">
                    Shop
                </Link>
                <Link href="#" className="hover:text-orange-500 transition-colors">
                    Our Story
                </Link>
                <Link href="#" className="hover:text-orange-500 transition-colors">
                    Sustainability
                </Link>
            </div>

            <button className="relative px-6 py-2 rounded-full bg-gradient-to-r from-orange-500 to-pink-500 text-white font-semibold text-sm overflow-hidden group">
                <span className="relative z-10">Order Now</span>
                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                <div className="absolute inset-0 rounded-full ring-2 ring-white/50 group-hover:ring-white/80 transition-all duration-300 blur-sm opacity-0 group-hover:opacity-100" />
            </button>
        </motion.nav>
    );
}
