"use client";

import { motion } from "framer-motion";
import { Product } from "@/data/products";
import { ArrowRight, Check, RefreshCw, Truck } from "lucide-react";

interface SectionProps {
    product: Product;
}

export const DetailsSection = ({ product }: SectionProps) => {
    return (
        <section className="py-24 px-6 md:px-20 bg-white">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <h2 className="text-4xl md:text-6xl font-bold mb-6 text-gray-900">
                        {product.detailsSection.title}
                    </h2>
                    <p className="text-lg text-gray-600 leading-relaxed">
                        {product.detailsSection.description}
                    </p>

                    <div className="mt-8 grid grid-cols-3 gap-4">
                        {product.stats.map((stat, idx) => (
                            <div key={idx} className="bg-gray-50 p-4 rounded-xl text-center">
                                <div className="text-2xl font-bold text-gray-900">{stat.val}</div>
                                <div className="text-sm text-gray-500 uppercase tracking-wide">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </motion.div>
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="relative h-[500px] rounded-3xl overflow-hidden bg-gray-100"
                >
                    {/* Product detail image */}
                    <img
                        src={product.detailsSection.imagePath}
                        alt={product.detailsSection.title}
                        className="absolute inset-0 w-full h-full object-cover"
                    />
                </motion.div>
            </div>
        </section>
    );
};

export const FreshnessSection = ({ product }: SectionProps) => {
    return (
        <section className="py-24 px-6 md:px-20 bg-gray-50">
            <div className="max-w-4xl mx-auto text-center">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-4xl md:text-6xl font-bold mb-8 text-gray-900"
                >
                    {product.freshnessSection.title}
                </motion.h2>
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="text-xl text-gray-600 leading-relaxed"
                >
                    {product.freshnessSection.description}
                </motion.p>

                <div className="mt-12 flex flex-wrap justify-center gap-4">
                    {product.features.map((feature, idx) => (
                        <motion.span
                            key={idx}
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.3 + idx * 0.1 }}
                            className="px-6 py-3 bg-white rounded-full shadow-sm text-gray-800 font-medium border border-gray-100"
                        >
                            {feature}
                        </motion.span>
                    ))}
                </div>
            </div>
        </section>
    );
};

export const BuyNowSection = ({ product }: SectionProps) => {
    return (
        <section className="py-24 px-6 md:px-20 bg-white">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16">
                <div className="space-y-8">
                    <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
                        Ready to taste the future?
                    </h2>
                    <div className="flex items-baseline gap-2">
                        <span className="text-5xl font-bold text-orange-500">{product.buyNowSection.price}</span>
                        <span className="text-gray-500">{product.buyNowSection.unit}</span>
                    </div>

                    <div className="space-y-4">
                        {product.buyNowSection.processingParams.map((param, idx) => (
                            <div key={idx} className="flex items-center gap-3 text-gray-700">
                                <div className="p-1 bg-green-100 rounded-full text-green-600">
                                    <Check size={16} />
                                </div>
                                {param}
                            </div>
                        ))}
                    </div>

                    <div className="pt-6 border-t border-gray-100 space-y-4">
                        <div className="flex gap-4 items-start">
                            <Truck className="text-gray-400 mt-1" />
                            <div>
                                <h4 className="font-semibold text-gray-900">Fast Delivery</h4>
                                <p className="text-sm text-gray-500">{product.buyNowSection.deliveryPromise}</p>
                            </div>
                        </div>
                        <div className="flex gap-4 items-start">
                            <RefreshCw className="text-gray-400 mt-1" />
                            <div>
                                <h4 className="font-semibold text-gray-900">Easy Returns</h4>
                                <p className="text-sm text-gray-500">{product.buyNowSection.returnPolicy}</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="bg-gray-50 p-8 rounded-3xl border border-gray-100 flex flex-col justify-center">
                    <h3 className="text-2xl font-bold mb-6">Order Summary</h3>
                    <div className="flex justify-between items-center mb-4 pb-4 border-b border-gray-200">
                        <span>{product.name} (6 Pack)</span>
                        <span className="font-bold">{product.buyNowSection.price}</span>
                    </div>
                    <div className="flex justify-between items-center mb-8">
                        <span className="text-gray-500">Shipping</span>
                        <span className="text-green-600 font-medium">Free</span>
                    </div>
                    <button className="w-full py-4 bg-black text-white rounded-xl font-bold text-lg hover:bg-gray-800 transition-colors flex items-center justify-center gap-2 group">
                        Add to Cart
                        <ArrowRight className="group-hover:translate-x-1 transition-transform" />
                    </button>
                    <p className="text-center text-xs text-gray-400 mt-4">Secure checkout powered by Stripe</p>
                </div>
            </div>
        </section>
    );
};
