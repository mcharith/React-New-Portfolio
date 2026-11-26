import {ArrowUp} from "lucide-react";
import {NAV_ITEMS, PROFILE, SOCIALS} from "@/lib/constants.js";

export const Footer = () => {
    return (
        <footer className="relative border-t border-border bg-card/60 backdrop-blur-md">
            <div className="container mx-auto py-10 md:py-12">
                <div className="flex flex-col items-center gap-8 md:flex-row md:items-start md:justify-between">
                    <div className="text-center md:text-left">
                        <a href="#hero" className="font-display text-xl font-bold">
                            {PROFILE.firstName} <span className="text-gradient">{PROFILE.lastName}</span>
                        </a>
                        <p className="mt-2 max-w-xs text-sm text-muted-foreground">
                            {PROFILE.role} building modern web and mobile experiences.
                        </p>
                    </div>

                    <nav aria-label="Footer" className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm md:max-w-md md:justify-end">
                        {NAV_ITEMS.map((item) => (
                            <a key={item.href} href={item.href} className="text-muted-foreground transition-colors hover:text-primary">
                                {item.name}
                            </a>
                        ))}
                    </nav>
                </div>

                <div className="mt-10 flex flex-col-reverse items-center gap-4 border-t border-border pt-6 sm:flex-row sm:justify-between">
                    <p className="text-sm text-muted-foreground text-center">
                        &copy; {new Date().getFullYear()} {PROFILE.firstName} {PROFILE.lastName}. All rights reserved.
                    </p>

                    <div className="flex items-center gap-2">
                        {SOCIALS.map(({name, href, icon: Icon}) => (
                            <a
                                key={name}
                                href={href}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={name}
                                className="inline-flex h-9 w-9 items-center justify-center rounded-full text-muted-foreground transition-colors hover:text-primary"
                            >
                                <Icon size={16}/>
                            </a>
                        ))}
                        <a
                            href="#hero"
                            aria-label="Back to top"
                            className="icon-badge ml-2 h-10 w-10 rounded-full transition-transform duration-300 hover:-translate-y-1"
                        >
                            <ArrowUp size={18}/>
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
};
