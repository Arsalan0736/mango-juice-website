"use client";

import { MotionValue, motion, useTransform } from "framer-motion";
import { Product } from "@/data/products";

interface ProductTextOverlaysProps {
    scrollYProgress: MotionValue<number>;
    product: Product;
}

const Section = ({
    children,
    opacity,
    y,
}: {
    children: React.ReactNode;
    opacity: MotionValue<number>;
    y: MotionValue<string>;
}) => {
    return (
        <motion.div
            style={{ opacity, y }}
            className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 pointer-events-none"
        >
            {children}
        </motion.div>
    );
};

export default function ProductTextOverlays({
    scrollYProgress,
    product,
}: ProductTextOverlaysProps) {
    // Section 1
    const opacity1 = useTransform(scrollYProgress, [0, 0.1, 0.2], [0, 1, 0]);
    const y1 = useTransform(scrollYProgress, [0, 0.2], ["50px", "-50px"]);

    // Section 2
    const opacity2 = useTransform(scrollYProgress, [0.2, 0.3, 0.4], [0, 1, 0]);
    const y2 = useTransform(scrollYProgress, [0.2, 0.4], ["50px", "-50px"]);

    // Section 3
    const opacity3 = useTransform(scrollYProgress, [0.4, 0.5, 0.6], [0, 1, 0]);
    const y3 = useTransform(scrollYProgress, [0.4, 0.6], ["50px", "-50px"]);

    // Section 4
    const opacity4 = useTransform(scrollYProgress, [0.6, 0.7, 0.8], [0, 1, 0]);
    const y4 = useTransform(scrollYProgress, [0.6, 0.8], ["50px", "-50px"]);

    return (
        <div className="absolute inset-0 z-10 pointer-events-none">
            <Section opacity={opacity1} y={y1}>
                <h1 className="text-6xl md:text-8xl font-black mb-4 tracking-tighter text-gray-900">
                    {product.section1.title}
                </h1>
                <p className="text-xl md:text-3xl font-light text-gray-600">
                    {product.section1.subtitle}
                </p>
            </Section>

            <Section opacity={opacity2} y={y2}>
                <h2 className="text-5xl md:text-7xl font-bold mb-4 text-gray-900">
                    {product.section2.title}
                </h2>
                <p className="text-xl md:text-2xl max-w-2xl text-gray-600">
                    {product.section2.subtitle}
                </p>
            </Section>

            <Section opacity={opacity3} y={y3}>
                <h2 className="text-5xl md:text-7xl font-bold mb-4 text-gray-900">
                    {product.section3.title}
                </h2>
                <p className="text-xl md:text-2xl max-w-2xl text-gray-600">
                    {product.section3.subtitle}
                </p>
            </Section>

            <Section opacity={opacity4} y={y4}>
                <h2 className="text-5xl md:text-7xl font-bold mb-4 text-gray-900">
                    {product.section4.title}
                </h2>
                <p className="text-xl md:text-2xl max-w-2xl text-gray-600">
                    {product.section4.subtitle}
                </p>
            </Section>
        </div>
    );
}
