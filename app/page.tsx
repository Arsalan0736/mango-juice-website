"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { products } from "@/data/products";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductBottleScroll from "@/components/ProductBottleScroll";
import {
    DetailsSection,
    FreshnessSection,
    BuyNowSection,
} from "@/components/ProductSections";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function Home() {
    const [currentIndex, setCurrentIndex] = useState(0);
    const product = products[currentIndex];

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [currentIndex]);

    const nextProduct = () => {
        setCurrentIndex((prev) => (prev + 1) % products.length);
    };

    const prevProduct = () => {
        setCurrentIndex((prev) => (prev - 1 + products.length) % products.length);
    };

    return (
        <main className="relative min-h-screen bg-white selection:bg-orange-500 selection:text-white">
            <Navbar />

            <AnimatePresence mode="wait">
                <motion.div
                    key={product.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    {/* Dynamic Background */}
                    <div
                        className="fixed inset-0 -z-10 transition-colors duration-1000"
                        style={{
                            background: `radial-gradient(circle at 50% 50%, ${product.themeColor}20 0%, #ffffff 100%)`,
                        }}
                    />

                    {/* Scroll Experience */}
                    <ProductBottleScroll product={product} />

                    {/* Content Sections */}
                    <div className="relative z-10 bg-white">
                        <DetailsSection product={product} />
                        <FreshnessSection product={product} />
                        <BuyNowSection product={product} />

                        {/* Next Flavor CTA */}
                        <section className="py-20 px-6 text-center bg-gray-900 text-white relative overflow-hidden">
                            <div className="absolute inset-0 opacity-20"
                                style={{ background: product.gradient }}
                            />
                            <div className="relative z-10 max-w-2xl mx-auto">
                                <h3 className="text-3xl font-bold mb-6">
                                    Want to try something else?
                                </h3>
                                <button
                                    onClick={nextProduct}
                                    className="px-8 py-4 bg-white text-gray-900 rounded-full font-bold text-lg hover:scale-105 transition-transform"
                                >
                                    Next Flavor: {products[(currentIndex + 1) % products.length].name}
                                </button>
                            </div>
                        </section>
                    </div>
                </motion.div>
            </AnimatePresence>

            <Footer />

            
        </main>
    );
}
