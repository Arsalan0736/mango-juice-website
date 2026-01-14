"use client";

import { useEffect, useRef, useState } from "react";
import { useScroll, useTransform } from "framer-motion";
import { Product } from "@/data/products";
import ProductTextOverlays from "./ProductTextOverlays";

interface ProductBottleScrollProps {
    product: Product;
}

export default function ProductBottleScroll({
    product,
}: ProductBottleScrollProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [isLoaded, setIsLoaded] = useState(false);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"],
    });

    const frameIndex = useTransform(scrollYProgress, [0, 1], [0, 39]);

    // Preload images
    useEffect(() => {
        const loadImages = async () => {
            const loadedImages: HTMLImageElement[] = [];
            const imageCount = 40;
            const ext = product.imageExtension || "jpg";

            for (let i = 1; i <= imageCount; i++) {
                const img = new Image();
                img.src = `${product.folderPath}/${i}.${ext}`;
                await new Promise((resolve, reject) => {
                    img.onload = resolve;
                    img.onerror = (e) => {
                        console.error(`Failed to load image ${i}`, e);
                        resolve(null);
                    };
                });
                loadedImages.push(img);
            }
            setImages(loadedImages);
            setIsLoaded(true);
        };

        loadImages();
    }, [product.folderPath, product.imageExtension]);

    // Draw to canvas
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas || images.length === 0) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const render = () => {
            const index = Math.min(
                Math.max(Math.floor(frameIndex.get()), 0),
                images.length - 1
            );
            const img = images[index];

            if (img && img.width > 0 && img.height > 0) {
                // High-DPI support
                const dpr = window.devicePixelRatio || 1;

                // Logical dimensions (CSS pixels)
                const logicalWidth = canvas.width / dpr;
                const logicalHeight = canvas.height / dpr;

                if (logicalWidth <= 0 || logicalHeight <= 0) return;

                const imgRatio = img.width / img.height;
                const canvasRatio = logicalWidth / logicalHeight;

                let drawWidth, drawHeight, offsetX, offsetY;

                // COVER logic: Fill the screen
                if (canvasRatio > imgRatio) {
                    // Canvas is wider -> Fit Width, crop Height
                    drawWidth = logicalWidth;
                    drawHeight = logicalWidth / imgRatio;
                    offsetX = 0;
                    offsetY = (logicalHeight - drawHeight) / 2;
                } else {
                    // Canvas is taller -> Fit Height, crop Width
                    drawHeight = logicalHeight;
                    drawWidth = logicalHeight * imgRatio;
                    offsetX = (logicalWidth - drawWidth) / 2;
                    offsetY = 0;
                }

                // Final check for finite values and image completion to prevent drawImage errors
                if (img.complete && isFinite(offsetX) && isFinite(offsetY) && isFinite(drawWidth) && isFinite(drawHeight)) {
                    try {
                        // Clear and draw
                        ctx.clearRect(0, 0, logicalWidth, logicalHeight);
                        ctx.imageSmoothingEnabled = true;
                        ctx.imageSmoothingQuality = "high";
                        ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
                    } catch (err) {
                        console.error("Error drawing to canvas:", err);
                    }
                }
            }
        };

        const unsubscribe = frameIndex.on("change", () => {
            requestAnimationFrame(render);
        });

        // Handle resize
        const handleResize = () => {
            const parent = canvas.parentElement;
            if (parent) {
                const dpr = window.devicePixelRatio || 1;
                const rect = parent.getBoundingClientRect();

                // Set actual size (physical pixels)
                canvas.width = rect.width * dpr;
                canvas.height = rect.height * dpr;

                // Scale context so drawing operations use logical pixels
                const ctx = canvas.getContext("2d");
                if (ctx) ctx.scale(dpr, dpr);

                // Set display size (CSS pixels)
                canvas.style.width = `${rect.width}px`;
                canvas.style.height = `${rect.height}px`;

                // Re-render immediately
                render();
            }
        };

        window.addEventListener("resize", handleResize);
        handleResize(); // Initial sizing

        // Initial render
        render();

        return () => {
            unsubscribe();
            window.removeEventListener("resize", handleResize);
        };
    }, [images, frameIndex, isLoaded]);

    return (
        <div ref={containerRef} className="relative h-[500vh]">
            <div className="sticky top-0 h-screen w-full overflow-hidden">
                <canvas
                    ref={canvasRef}
                    className="absolute inset-0 w-full h-full contrast-[1.05] saturate-[1.05] will-change-transform"
                />
                <ProductTextOverlays
                    scrollYProgress={scrollYProgress}
                    product={product}
                />
            </div>
        </div>
    );
}
