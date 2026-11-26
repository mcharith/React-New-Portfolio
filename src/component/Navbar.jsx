import {useEffect, useState} from "react";
import {Menu, X} from "lucide-react";
import {cn} from "@/lib/util.js";
import {ThemeToggle} from "@/component/ThemeToggle.jsx";
import {NAV_ITEMS, PROFILE, SOCIALS} from "@/lib/constants.js";

export const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [activeId, setActiveId] = useState("hero");

    // Compact, frosted navbar once the page is scrolled
    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 10);
        handleScroll();
        window.addEventListener("scroll", handleScroll, {passive: true});
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Highlight the nav link for the section currently in view
    useEffect(() => {
        const sections = NAV_ITEMS
            .map((item) => document.querySelector(item.href))
            .filter(Boolean);

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) setActiveId(entry.target.id);
                });
            },
            {rootMargin: "-45% 0px -50% 0px"}
        );

        sections.forEach((section) => observer.observe(section));
        return () => observer.disconnect();
    }, []);

    // Lock page scroll + close on Escape while the mobile menu is open
    useEffect(() => {
        if (!isMenuOpen) return;

        const onKey = (e) => e.key === "Escape" && setIsMenuOpen(false);
        const onResize = () => window.innerWidth >= 1024 && setIsMenuOpen(false);
        const previousOverflow = document.body.style.overflow;

        document.body.style.overflow = "hidden";
        window.addEventListener("keydown", onKey);
        window.addEventListener("resize", onResize);
        return () => {
            document.body.style.overflow = previousOverflow;
            window.removeEventListener("keydown", onKey);
            window.removeEventListener("resize", onResize);
        };
    }, [isMenuOpen]);

    return (
        <header
            className={cn(
                "fixed inset-x-0 top-0 z-50 transition-all duration-300",
                isScrolled || isMenuOpen
                    ? "py-3 bg-background/75 backdrop-blur-xl border-b border-border/60 shadow-[0_8px_30px_-12px_rgba(0,0,0,0.25)]"
                    : "py-5 border-b border-transparent"
            )}
        >
            <nav className="container flex items-center justify-between gap-4" aria-label="Main">
                <a href="#hero" className="group flex items-center gap-2.5 font-display text-lg sm:text-xl font-bold">
                    <span className="icon-badge h-9 w-9 text-sm font-bold transition-transform duration-300 group-hover:rotate-6">
                        {PROFILE.firstName[0]}{PROFILE.lastName[0]}
                    </span>
                    <span>
                        {PROFILE.firstName} <span className="text-gradient">{PROFILE.lastName}</span>
                    </span>
                </a>

                {/* Desktop nav */}
                <div className="hidden lg:flex items-center gap-1 rounded-full border border-border/60 bg-card/50 p-1 backdrop-blur-md">
                    {NAV_ITEMS.map((item) => {
                        const isActive = activeId === item.href.slice(1);
                        return (
                            <a
                                key={item.href}
                                href={item.href}
                                aria-current={isActive ? "true" : undefined}
                                className={cn(
                                    "rounded-full px-3.5 py-1.5 text-sm font-medium transition-all duration-300",
                                    isActive
                                        ? "bg-brand-gradient text-white shadow-[0_4px_14px_-4px_rgba(224,47,87,0.7)]"
                                        : "text-foreground/70 hover:text-foreground hover:bg-secondary"
                                )}
                            >
                                {item.name}
                            </a>
                        );
                    })}
                </div>

                <div className="flex items-center gap-2">
                    <ThemeToggle />
                    <button
                        type="button"
                        onClick={() => setIsMenuOpen((prev) => !prev)}
                        className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card/70 backdrop-blur-md"
                        aria-label={isMenuOpen ? "Close menu" : "Open menu"}
                        aria-expanded={isMenuOpen}
                        aria-controls="mobile-menu"
                    >
                        {isMenuOpen ? <X size={20}/> : <Menu size={20}/>}
                    </button>
                </div>
            </nav>

            {/* Mobile nav */}
            <div
                id="mobile-menu"
                className={cn(
                    "lg:hidden fixed inset-x-0 top-[65px] h-[calc(100dvh-65px)] bg-background",
                    "transition-all duration-300",
                    isMenuOpen ? "opacity-100 visible" : "opacity-0 invisible pointer-events-none"
                )}
            >
                <div className="container flex h-full flex-col justify-between overflow-y-auto py-8">
                    <ul className="flex flex-col gap-1">
                        {NAV_ITEMS.map((item, i) => {
                            const isActive = activeId === item.href.slice(1);
                            return (
                                <li
                                    key={item.href}
                                    className={cn(
                                        "transition-all duration-500",
                                        isMenuOpen ? "translate-x-0 opacity-100" : "-translate-x-4 opacity-0"
                                    )}
                                    style={{transitionDelay: isMenuOpen ? `${i * 40}ms` : "0ms"}}
                                >
                                    <a
                                        href={item.href}
                                        onClick={() => setIsMenuOpen(false)}
                                        tabIndex={isMenuOpen ? 0 : -1}
                                        className={cn(
                                            "flex items-center justify-between rounded-xl px-4 py-3.5 font-display text-2xl font-semibold transition-colors",
                                            isActive ? "text-gradient" : "text-foreground/80 hover:bg-secondary"
                                        )}
                                    >
                                        {item.name}
                                        <span className="text-sm font-sans text-muted-foreground">0{i + 1}</span>
                                    </a>
                                </li>
                            );
                        })}
                    </ul>

                    <div className="flex items-center gap-3 px-4 pt-8">
                        {SOCIALS.map(({name, href, icon: Icon}) => (
                            <a
                                key={name}
                                href={href}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={name}
                                tabIndex={isMenuOpen ? 0 : -1}
                                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card text-foreground/80 transition-colors hover:text-primary hover:border-primary/50"
                            >
                                <Icon size={18}/>
                            </a>
                        ))}
                    </div>
                </div>
            </div>
        </header>
    );
};
