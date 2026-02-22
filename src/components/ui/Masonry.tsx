import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { motion, AnimatePresence } from "framer-motion";
import clsx from "clsx";

interface MasonryItem {
    id: string | number;
    img: string;
    url?: string;
    height?: number | string;
    title?: string;
    category?: string;
    colSpan?: string;
    rowSpan?: string;
    objectPosition?: string;
}

interface MasonryProps {
    items: MasonryItem[];
    duration?: number;
    gap?: string;
    columns?: number;
}

export const Masonry = ({
    items,
    duration = 0.8,
    gap = "gap-4",
    columns = 4
}: MasonryProps) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const [playingUrl, setPlayingUrl] = useState<string | null>(null);

    // Entrance Animation
    useEffect(() => {
        if (!containerRef.current) return;

        const elements = containerRef.current.querySelectorAll(".masonry-item");
        if (!elements.length) return;

        gsap.set(elements, { opacity: 0 });

        gsap.fromTo(elements,
            {
                opacity: 0,
                y: 40,
            },
            {
                opacity: 1,
                y: 0,
                duration: duration,
                stagger: 0.12, // Updated stagger
                ease: "power3.out", // Updated ease
                delay: 0.2,
            }
        );
    }, [items, duration]);

    // Body scroll lock
    useEffect(() => {
        if (playingUrl) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
        return () => {
            document.body.style.overflow = '';
        };
    }, [playingUrl]);

    // ESC to close modal
    useEffect(() => {
        const handleEsc = (e: KeyboardEvent) => {
            if (e.key === 'Escape') setPlayingUrl(null);
        };
        window.addEventListener('keydown', handleEsc);
        return () => window.removeEventListener('keydown', handleEsc);
    }, []);

    const getEmbedUrl = (url: string) => {
        if (!url) return "";
        const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
        const match = url.match(regExp);
        const videoId = (match && match[2].length === 11) ? match[2] : null;
        if (videoId) {
            return `https://www.youtube.com/embed/${videoId}?autoplay=1&modestbranding=1&rel=0`;
        }
        return url;
    };

    return (
        <div className="w-full h-full relative">
            <div
                ref={containerRef}
                className={clsx(
                    "grid w-full h-full overflow-hidden grid-flow-dense grid-rows-12 max-w-3xl mx-auto",
                    gap,
                    columns === 4 && "grid-cols-2 md:grid-cols-3 lg:grid-cols-4",
                    columns === 6 && "grid-cols-2 md:grid-cols-4 lg:grid-cols-6",
                    columns === 3 && "grid-cols-3",
                    ![3, 4, 6].includes(columns) && `grid-cols-${columns}`
                )}
            >
                {items.map((item, index) => {
                    const isHero = index === 0;

                    return (
                        <div
                            key={item.id}
                            className={clsx(
                                "masonry-item opacity-0 group/masonry",
                                item.colSpan || "col-span-1",
                                item.rowSpan || "row-span-1"
                            )}
                        >
                            <div
                                className={clsx(
                                    "relative w-full h-full rounded-2xl cursor-pointer transition-all duration-500 ease-out",
                                    "hover:z-20 hover:shadow-2xl hover:brightness-110 hover:saturate-110",
                                    isHero && "shadow-xl"
                                )}
                                onClick={() => setPlayingUrl(item.url || null)}
                            >
                                {/* Inner wrapper for scale animation */}
                                <div className={clsx(
                                    "w-full h-full rounded-2xl overflow-hidden relative transition-transform duration-500 ease-out",
                                    "group-hover/masonry:scale-[1.03]"
                                )}>
                                    {/* Ambient Zoom for Hero */}
                                    <motion.div
                                        className="absolute inset-0 w-full h-full"
                                        animate={isHero ? {
                                            scale: [1, 1.05, 1],
                                        } : {}}
                                        transition={isHero ? {
                                            duration: 10,
                                            repeat: Infinity,
                                            ease: "easeInOut"
                                        } : { duration: 0 }}
                                    >
                                        <img
                                            src={item.img || "/placeholder.jpg"}
                                            alt={item.title || "Portfolio Item"}
                                            className="w-full h-full object-cover"
                                            style={{ objectPosition: item.objectPosition || 'center' }}
                                            onError={(e) => {
                                                (e.target as HTMLImageElement).src = '/placeholder.jpg';
                                            }}
                                        />
                                    </motion.div>

                                    {/* Cinematic Vignette for Hero */}
                                    {isHero && (
                                        <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle,transparent_40%,rgba(0,0,0,0.3)_100%)] opacity-40" />
                                    )}

                                    {/* Cinematic Gradient Overlay */}
                                    <div className={clsx(
                                        "absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 group-hover/masonry:opacity-100 transition-opacity duration-500 ease-out",
                                        isHero && "bg-gradient-to-t from-black/70 via-black/30 to-transparent opacity-100"
                                    )} />

                                    {/* Light Sweep Effect */}
                                    <div className="absolute inset-x-[-100%] inset-y-0 bg-gradient-to-r from-transparent via-white/5 to-transparent skew-x-[-25deg] group-hover/masonry:translate-x-[200%] transition-transform duration-1000 ease-in-out pointer-events-none" />

                                    {/* Play Icon Hint */}
                                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover/masonry:opacity-100 transition-opacity duration-300">
                                        <div className="bg-[#CEFE55] p-3 rounded-full shadow-lg transform scale-90 group-hover/masonry:scale-100 transition-transform duration-300">
                                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-black fill-current" viewBox="0 0 24 24">
                                                <path d="M8 5v14l11-7z" />
                                            </svg>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Premium Video Modal */}
            <AnimatePresence>
                {playingUrl && (
                    <motion.div
                        className="fixed inset-0 z-[9999] flex items-center justify-center p-4 md:p-12 lg:p-24"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                    >
                        {/* Backdrop */}
                        <div
                            className="absolute inset-0 bg-black/60 backdrop-blur-xl"
                            onClick={() => setPlayingUrl(null)}
                        />

                        {/* Modal Content */}
                        <motion.div
                            className="relative w-full aspect-video max-w-6xl bg-black rounded-3xl overflow-hidden shadow-2xl border border-white/10"
                            initial={{ scale: 0.95, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.95, opacity: 0 }}
                            transition={{ duration: 0.3, ease: "easeOut" }}
                        >
                            <iframe
                                className="w-full h-full border-0"
                                src={getEmbedUrl(playingUrl)}
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen
                            />
                            {/* Close Button UI (optional but good) */}
                            <button
                                onClick={() => setPlayingUrl(null)}
                                className="absolute top-4 right-4 text-white/50 hover:text-white transition-colors"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};
