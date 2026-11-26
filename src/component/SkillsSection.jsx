import {useState} from "react";
import {cn} from "@/lib/util.js";
import {FaHtml5, FaCss3Alt, FaJs, FaReact, FaNodeJs, FaJava, FaGitAlt, FaFigma, FaDocker} from "react-icons/fa";
import {
    SiTypescript,
    SiTailwindcss,
    SiExpress,
    SiMongodb,
    SiMysql,
    SiIntellijidea,
    SiWebstorm,
    SiFirebase,
} from "react-icons/si";
import {TbBrandReactNative} from "react-icons/tb";
import {VscVscode} from "react-icons/vsc";
import {SectionHeading} from "@/component/SectionHeading.jsx";
import {Reveal} from "@/component/Reveal.jsx";

const skills = [
    {name: "HTML", category: "frontend", icon: FaHtml5, color: "text-[#E34F26]"},
    {name: "CSS", category: "frontend", icon: FaCss3Alt, color: "text-[#1572B6]"},
    {name: "JavaScript", category: "frontend", icon: FaJs, color: "text-[#F7DF1E]"},
    {name: "React", category: "frontend", icon: FaReact, color: "text-[#61DAFB]"},
    {name: "TypeScript", category: "frontend", icon: SiTypescript, color: "text-[#3178C6]"},
    {name: "Tailwind CSS", category: "frontend", icon: SiTailwindcss, color: "text-[#38BDF8]"},
    {name: "React Native", category: "frontend", icon: TbBrandReactNative, color: "text-[#61DAFB]"},

    {name: "Node.js", category: "backend", icon: FaNodeJs, color: "text-[#339933]"},
    {name: "Express", category: "backend", icon: SiExpress, color: "text-foreground"},
    {name: "MongoDB", category: "backend", icon: SiMongodb, color: "text-[#47A248]"},
    {name: "MySQL", category: "backend", icon: SiMysql, color: "text-[#4479A1]"},
    {name: "Java", category: "backend", icon: FaJava, color: "text-[#E76F00]"},
    {name: "Firebase", category: "backend", icon: SiFirebase, color: "text-[#FFCA28]"},

    {name: "Git / GitHub", category: "tools", icon: FaGitAlt, color: "text-[#F05032]"},
    {name: "IntelliJ IDEA", category: "tools", icon: SiIntellijidea, color: "text-foreground"},
    {name: "VS Code", category: "tools", icon: VscVscode, color: "text-[#007ACC]"},
    {name: "WebStorm", category: "tools", icon: SiWebstorm, color: "text-[#07C3F2]"},
    {name: "Figma", category: "tools", icon: FaFigma, color: "text-[#F24E1E]"},
    {name: "Docker", category: "tools", icon: FaDocker, color: "text-[#2496ED]"},
];

const categories = ["all", "frontend", "backend", "tools"];

export const SkillsSection = () => {
    const [activeCategory, setActiveCategory] = useState("all");

    const filteredSkills = skills.filter(
        (skill) => activeCategory === "all" || skill.category === activeCategory
    );

    return (
        <section id="skills" className="relative py-24 md:py-32 bg-secondary/40">
            <div className="container mx-auto">
                <SectionHeading
                    eyebrow="Tech Stack"
                    title="My"
                    highlight="Skills"
                    description="Technologies and tools I use to design, build and ship products."
                />

                <Reveal className="mb-10 md:mb-12 flex justify-center">
                    <div
                        role="tablist"
                        aria-label="Skill categories"
                        className="inline-flex max-w-full gap-1 overflow-x-auto rounded-full border border-border bg-card/70 p-1 backdrop-blur-md [scrollbar-width:none]"
                    >
                        {categories.map((category) => {
                            const isActive = activeCategory === category;
                            const count = category === "all"
                                ? skills.length
                                : skills.filter((s) => s.category === category).length;
                            return (
                                <button
                                    key={category}
                                    type="button"
                                    role="tab"
                                    aria-selected={isActive}
                                    onClick={() => setActiveCategory(category)}
                                    className={cn(
                                        "flex shrink-0 items-center gap-1.5 rounded-full px-3.5 sm:px-5 py-2 text-sm font-medium capitalize transition-all duration-300",
                                        isActive
                                            ? "bg-brand-gradient text-white shadow-[0_4px_14px_-4px_rgba(224,47,87,0.7)]"
                                            : "text-foreground/70 hover:text-foreground"
                                    )}
                                >
                                    {category}
                                    <span
                                        className={cn(
                                            "hidden sm:inline rounded-full px-1.5 text-[11px] leading-5",
                                            isActive ? "bg-white/20" : "bg-secondary text-muted-foreground"
                                        )}
                                    >
                                        {count}
                                    </span>
                                </button>
                            );
                        })}
                    </div>
                </Reveal>

                <Reveal className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4">
                    {filteredSkills.map(({name, icon: Icon, color}, i) => (
                        <div
                            key={`${activeCategory}-${name}`}
                            className="glass-card card-hover group flex flex-col items-center justify-center gap-3 p-5 sm:p-6 opacity-0 animate-fade-in"
                            style={{animationDelay: `${i * 40}ms`}}
                        >
                            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-secondary transition-transform duration-300 group-hover:scale-110">
                                <Icon className={cn("h-8 w-8", color)} aria-hidden="true"/>
                            </span>
                            <h3 className="font-sans text-sm sm:text-base font-semibold text-center">{name}</h3>
                        </div>
                    ))}
                </Reveal>
            </div>
        </section>
    );
};
