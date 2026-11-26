import {Code2, Download, Layers, Mail, Smartphone, Trophy, FolderGit2, Award} from "lucide-react";
import {SectionHeading} from "@/component/SectionHeading.jsx";
import {Reveal} from "@/component/Reveal.jsx";
import {PROFILE} from "@/lib/constants.js";

const services = [
    {
        icon: Code2,
        title: "Web Development",
        description: "Creating responsive websites and applications with modern frameworks.",
    },
    {
        icon: Layers,
        title: "UI/UX Design",
        description: "Designing intuitive user interfaces and seamless user experiences.",
    },
    {
        icon: Smartphone,
        title: "Mobile App Development",
        description:
            "Developing mobile applications from concept to deployment, with a focus on user experience, performance and maintainability.",
    },
];

const highlights = [
    {icon: FolderGit2, value: "6+", label: "Projects built"},
    {icon: Award, value: "3", label: "Certifications"},
    {icon: Trophy, value: "2nd", label: "Place · Circle Edge"},
];

export const AboutSection = () => {
    return (
        <section id="about" className="relative py-24 md:py-32">
            <div className="container mx-auto">
                <SectionHeading eyebrow="About" title="About" highlight="Me"/>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
                    <Reveal className="space-y-6 text-center lg:text-left">
                        <h3 className="text-2xl sm:text-3xl font-semibold">
                            Passionate <span className="text-gradient">Full-Stack Developer</span>
                        </h3>

                        <p className="text-muted-foreground leading-relaxed">
                            With over 3 years of experience in web development, I specialize in creating responsive,
                            accessible, and performant web applications using modern technologies.
                        </p>

                        <p className="text-muted-foreground leading-relaxed">
                            I&apos;m passionate about creating elegant solutions to complex problems, and I&apos;m
                            constantly learning new technologies and techniques to stay at the forefront of the
                            ever-evolving web landscape.
                        </p>

                        <div className="grid grid-cols-3 gap-3 pt-2">
                            {highlights.map(({icon: Icon, value, label}) => (
                                <div key={label} className="glass-card p-3 sm:p-4 text-center">
                                    <Icon className="mx-auto mb-2 h-5 w-5 text-primary"/>
                                    <div className="font-display text-xl sm:text-2xl font-bold text-gradient">{value}</div>
                                    <div className="mt-0.5 text-[11px] sm:text-xs text-muted-foreground leading-tight">{label}</div>
                                </div>
                            ))}
                        </div>

                        <div className="flex flex-col sm:flex-row gap-3 pt-2 justify-center lg:justify-start">
                            <a href="#contact" className="cosmic-button">
                                <Mail size={18}/>
                                Get In Touch
                            </a>
                            <a href={PROFILE.cvUrl} download={PROFILE.cvFileName} className="outline-button">
                                <Download size={18}/>
                                Download CV
                            </a>
                        </div>
                    </Reveal>

                    <div className="grid grid-cols-1 gap-4 sm:gap-5">
                        {services.map(({icon: Icon, title, description}, i) => (
                            <Reveal key={title} delay={i * 120}>
                                <div className="glass-card card-hover group p-5 sm:p-6">
                                    <div className="flex items-start gap-4 text-left">
                                        <span className="icon-badge h-12 w-12 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
                                            <Icon size={22}/>
                                        </span>
                                        <div>
                                            <h4 className="text-lg font-semibold">{title}</h4>
                                            <p className="mt-1 text-sm sm:text-base text-muted-foreground leading-relaxed">
                                                {description}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};
