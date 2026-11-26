import {useState} from "react";
import {Moon, Sun} from "lucide-react";
import {cn} from "@/lib/util.js";

// index.html applies the saved/system theme before React mounts,
// so we read the current state straight from the <html> class.
const getIsDark = () =>
    typeof document !== "undefined" && document.documentElement.classList.contains("dark");

export const ThemeToggle = ({className}) => {
    const [isDarkMode, setIsDarkMode] = useState(getIsDark);

    const toggleTheme = () => {
        const next = !isDarkMode;
        document.documentElement.classList.toggle("dark", next);
        try {
            localStorage.setItem("theme", next ? "dark" : "light");
        } catch {
            /* storage unavailable (private mode) */
        }
        setIsDarkMode(next);
    };

    return (
        <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
            title={isDarkMode ? "Light mode" : "Dark mode"}
            className={cn(
                "relative inline-flex h-10 w-10 items-center justify-center rounded-full",
                "border border-border bg-card/70 backdrop-blur-md text-foreground",
                "transition-all duration-300 hover:border-primary/50 hover:text-primary",
                className
            )}
        >
            <Sun
                className={cn(
                    "absolute h-[18px] w-[18px] transition-all duration-500",
                    isDarkMode ? "rotate-0 scale-100 opacity-100" : "-rotate-90 scale-0 opacity-0"
                )}
            />
            <Moon
                className={cn(
                    "absolute h-[18px] w-[18px] transition-all duration-500",
                    isDarkMode ? "rotate-90 scale-0 opacity-0" : "rotate-0 scale-100 opacity-100"
                )}
            />
        </button>
    );
};
