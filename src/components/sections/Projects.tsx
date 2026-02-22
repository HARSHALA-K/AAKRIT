import clsx from 'clsx';
import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabaseClient';
import { Masonry } from '../ui/Masonry';

interface PortfolioVideo {
    id: string | number;
    youtube_url?: string;
    link?: string;
    url?: string;
    video_link?: string;
    video_url?: string;
    image_url?: string;
    Title?: string;
    title?: string;
}

function Portfolio({
    id = "portfolio", className
}: { id?: string; className?: string; }) {
    const [videos, setVideos] = useState<PortfolioVideo[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchVideos = async () => {
            try {
                const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
                const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

                if (!supabaseUrl || !supabaseKey) {
                    throw new Error("Missing Supabase environment variables!");
                }

                const { data, error } = await supabase.from('portfolio').select('*').limit(18);

                if (error) throw error;

                if (data) {
                    setVideos(data);
                }
            } catch (err: unknown) {
                console.error('Error fetching portfolio:', err);
                setError(err instanceof Error ? err.message : 'Failed to load videos');
            } finally {
                setLoading(false);
            }
        };
        fetchVideos();
    }, []);

    const getYoutubeId = (url: string) => {
        if (!url) return null;
        const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
        const match = url.match(regExp);
        return (match && match[2].length === 11) ? match[2] : null;
    };


    return (
        <section
            id={id}
            className={clsx("h-[100dvh] w-full lg:w-screen flex flex-col bg-background flex-shrink-0 relative overflow-hidden", className)}
            style={{ paddingTop: '80px', paddingBottom: '80px' }}
        >
            {/* Hide scrollbar CSS */}
            <style>{`
                .portfolio-scroll::-webkit-scrollbar { display: none; }
                .portfolio-scroll { -ms-overflow-style: none; scrollbar-width: none; }
            `}</style>

            {/* HEADING */}
            <div className="flex-shrink-0 text-center px-8" style={{ position: 'relative', zIndex: 10, marginBottom: '30px' }}>
                <h2
                    className="font-black text-text uppercase tracking-[0.1em] text-center text-8xl"
                    style={{ lineHeight: '1' }}
                >
                    OUR PORTFOLIO
                </h2>
                <div className="mx-auto" style={{
                    width: '80%',
                    maxWidth: '1200px',
                    height: '4px',
                    background: 'linear-gradient(90deg, transparent 0%, #000000 50%, transparent 100%)',
                    marginTop: '4px',
                    borderRadius: '2px',
                    opacity: 0.8
                }} />
            </div>

            {/* MAGIC BENTO CONTAINER */}
            <div className="flex-1 overflow-hidden mx-auto w-[60%] max-w-2xl px-2 h-full shadow-[0_0_50px_rgba(0,0,0,0.3)] backdrop-blur-sm border border-white/10" style={{
                background: 'rgba(254, 168, 0, 0.85)',
                borderRadius: '32px',
                padding: '12px'
            }}>
                {loading ? (
                    <div className="text-center text-white/50 py-10">
                        <p>Loading portfolio...</p>
                    </div>
                ) : error ? (
                    <div className="text-center text-red-500 py-10">
                        <p className="font-bold">Error loading videos:</p>
                        <p>{error}</p>
                    </div>
                ) : (
                    <div className="w-full h-full overflow-hidden">
                        <Masonry
                            items={videos.slice(0, 6).map((video, index) => {
                                const videoUrl = String(video.youtube_url || video.link || video.url || video.video_link || video.video_url || "");
                                const videoId = getYoutubeId(videoUrl);
                                const img = videoId ? `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg` : video.image_url || '/placeholder.jpg';

                                // A3/A4 Balanced Rectangular Spans (3 Columns, 12 rows each)
                                // Column 1: A3(7) + A4(5) = 12
                                // Column 2: A4(5) + A3(7) = 12
                                // Column 3: A3(7) + A4(5) = 12
                                const rowSpans = ["row-span-7", "row-span-5", "row-span-5", "row-span-7", "row-span-7", "row-span-5"];
                                const colSpans = ["col-span-1", "col-span-1", "col-span-1", "col-span-1", "col-span-1", "col-span-1"];

                                const categories = [
                                    "Cinematic Video",
                                    "Brand Film",
                                    "TV Commercial",
                                    "Creative Edit",
                                    "Documentary",
                                    "Social Media"
                                ];

                                // Crop focal points
                                const objectPositions = [
                                    'center center',
                                    'center top',
                                    'center 30%',
                                    'center bottom',
                                    'center center',
                                    'center 40%',
                                ];

                                return {
                                    id: video.id || index,
                                    img: img,
                                    url: videoUrl,
                                    title: video.Title || video.title || "",
                                    category: categories[index] || "Cinematic Project",
                                    rowSpan: rowSpans[index],
                                    colSpan: colSpans[index],
                                    objectPosition: objectPositions[index]
                                };
                            })}
                            duration={0.6}
                            columns={3}
                            gap="gap-6"
                        />
                    </div>
                )}
            </div>

            {/* Bottom Dark Shade Placeholder - ensure it's below content */}
            <div className="absolute bottom-0 left-0 right-0 h-[100px] bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
        </section>
    );
};

export default Portfolio;
