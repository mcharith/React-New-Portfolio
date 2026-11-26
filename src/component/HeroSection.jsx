import {ArrowDown, ArrowRight, Download} from "lucide-react";
import {PROFILE, SOCIALS} from "@/lib/constants.js";

export const HeroSection = () => {
    return (
        <section
            id="hero"
            className="relative flex min-h-[100svh] flex-col items-center justify-center px-0 pt-28 pb-24"
        >
            <div className="container relative z-10 mx-auto max-w-4xl text-center">
                <div className="opacity-0 animate-fade-in">
                    <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-4 py-1.5 text-xs sm:text-sm font-medium text-muted-foreground backdrop-blur-md">
                        <span className="relative flex h-2 w-2">
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                        </span>
                        {PROFILE.role} · Full-Stack Developer
                    </span>
                </div>

                <h1 className="mt-6 text-[2.6rem] leading-[1.05] sm:text-6xl md:text-7xl lg:text-8xl font-bold">
                    <span className="block opacity-0 animate-fade-in-delay-1">Hi, I&apos;m</span>
                    <span className="block text-gradient opacity-0 animate-fade-in-delay-2 pb-2">
                        {PROFILE.firstName} {PROFILE.lastName}
                    </span>
                </h1>

                <p className="mx-auto mt-6 max-w-2xl text-base sm:text-lg md:text-xl text-muted-foreground leading-relaxed opacity-0 animate-fade-in-delay-3">
                    A passionate Software Engineer with industry experience in full-stack development. I build modern
                    web applications across frontend, backend, database and deployment, turning ideas into reliable
                    software and continuously growing with evolving technologies.
                </p>

                <div className="mt-10 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4 opacity-0 animate-fade-in-delay-4">
                    <a href="#projects" className="cosmic-button group">
                        View My Work
                        <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-1"/>
                    </a>
                    <a href={PROFILE.cvUrl} download={PROFILE.cvFileName} className="outline-button">
                        <Download size={18}/>
                        Download CV
                    </a>
                </div>

                <div className="mt-10 flex items-center justify-center gap-3 opacity-0 animate-fade-in-delay-4">
                    {SOCIALS.map(({name, href, icon: Icon}) => (
                        <a
                            key={name}
                            href={href}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={name}
                            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card/60 text-foreground/70 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:text-primary"
                        >
                            <Icon size={18}/>
                        </a>
                    ))}
                </div>
            </div>

            <a
                href="#about"
                aria-label="Scroll to About section"
                className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-xs uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:text-primary sm:flex"
            >
                Scroll
                <span className="flex h-9 w-6 items-start justify-center rounded-full border-2 border-current p-1">
                    <ArrowDown size={12} className="animate-bounce"/>
                </span>
            </a>
        </section>
    );
};
