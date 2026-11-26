import {useEffect, useState} from "react";

const createStars = () => {
    // Fewer stars on small screens keeps mobile scrolling smooth
    const density = window.innerWidth < 768 ? 14000 : 9000;
    const count = Math.min(160, Math.floor((window.innerWidth * window.innerHeight) / density));

    return Array.from({length: count}, (_, id) => ({
        id,
        size: Math.random() * 2.2 + 0.8,
        x: Math.random() * 100,
        y: Math.random() * 100,
        opacity: Math.random() * 0.5 + 0.4,
        duration: Math.random() * 4 + 2,
    }));
};

const createMeteors = () =>
    Array.from({length: 4}, (_, id) => ({
        id,
        size: Math.random() * 2 + 1,
        x: Math.random() * 100,
        y: Math.random() * 20,
        delay: Math.random() * 15,
        duration: Math.random() * 3 + 3,
    }));

export const StarBackground = () => {
    const [stars, setStars] = useState(createStars);
    const [meteors] = useState(createMeteors);

    useEffect(() => {
        let timeout;
        let lastWidth = window.innerWidth;
        const handleResize = () => {
            // Ignore height-only resizes (mobile address bar show/hide)
            if (window.innerWidth === lastWidth) return;
            lastWidth = window.innerWidth;
            clearTimeout(timeout);
            timeout = setTimeout(() => setStars(createStars()), 200);
        };

        window.addEventListener("resize", handleResize);
        return () => {
            clearTimeout(timeout);
            window.removeEventListener("resize", handleResize);
        };
    }, []);

    return (
        <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none" aria-hidden="true">
            {/* Soft brand-coloured aurora (both themes) */}
            <div className="absolute -top-40 -left-32 h-[28rem] w-[28rem] rounded-full bg-[#ff5a57]/20 dark:bg-[#ff5a57]/12 blur-[110px] animate-blob" />
            <div className="absolute top-1/3 -right-40 h-[32rem] w-[32rem] rounded-full bg-[#6700a3]/15 dark:bg-[#6700a3]/25 blur-[120px] animate-blob [animation-delay:-6s]" />
            <div className="absolute -bottom-40 left-1/4 h-[26rem] w-[26rem] rounded-full bg-[#e02f57]/12 dark:bg-[#e02f57]/12 blur-[120px] animate-blob [animation-delay:-12s]" />

            {/* Subtle grid */}
            <div
                className="absolute inset-0 opacity-[0.35] dark:opacity-[0.25] [mask-image:radial-gradient(ellipse_at_top,black_20%,transparent_70%)]"
                style={{
                    backgroundImage:
                        "linear-gradient(to right, hsl(var(--border)) 1px, transparent 1px), linear-gradient(to bottom, hsl(var(--border)) 1px, transparent 1px)",
                    backgroundSize: "56px 56px",
                }}
            />

            {/* Stars + meteors only in dark mode */}
            <div className="hidden dark:block">
                {stars.map((star) => (
                    <div
                        key={star.id}
                        className="star animate-pulse-subtle"
                        style={{
                            width: `${star.size}px`,
                            height: `${star.size}px`,
                            left: `${star.x}%`,
                            top: `${star.y}%`,
                            opacity: star.opacity,
                            animationDuration: `${star.duration}s`,
                        }}
                    />
                ))}

                {meteors.map((meteor) => (
                    <div
                        key={meteor.id}
                        className="meteor animate-meteor"
                        style={{
                            width: `${meteor.size * 50}px`,
                            height: `${meteor.size}px`,
                            left: `${meteor.x}%`,
                            top: `${meteor.y}%`,
                            animationDelay: `${meteor.delay}s`,
                            animationDuration: `${meteor.duration}s`,
                        }}
                    />
                ))}
            </div>
        </div>
    );
};
