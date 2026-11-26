import {useState} from "react";
import {ArrowRight, ExternalLink} from "lucide-react";
import {FaGithub} from "react-icons/fa";
import watchStoreImg from "@/assets/projects/watch-store.webp";
import wineStoreImg from "@/assets/projects/wine-store-management.webp";
import onlineBusImg from "@/assets/projects/online-bus-seat-reservation.webp";
import utaxImg from "@/assets/projects/utax-cover.webp";
import libraryImg from "@/assets/projects/library-management-system.webp";
import expensio from "@/assets/projects/expensio.webp";
import {SectionHeading} from "@/component/SectionHeading.jsx";
import {Reveal} from "@/component/Reveal.jsx";
import {PROFILE} from "@/lib/constants.js";

// Leave demoUrl / githubUrl empty to hide that link on the card.
const projects = [
    {
        id: 5,
        title: "Simplify Tax Assistant System",
        badge: "🥈 2nd Place · Circle Edge",
        description:
            "As part of my team project U-Tax, developed for the Circle Edge competition, we built a tax management solution using the MERN stack (MongoDB, Express.js, React, Node.js). The system helps Sri Lankan taxpayers easily calculate and manage their taxes through a user-friendly interface and secure backend. This collaborative project showcased our ability to apply modern technologies to real-world problems, and our team was awarded Second Place in the competition.",
        image: utaxImg,
        tags: ["MERN", "OCR", "JWT"],
        demoUrl: "https://urtaxcalculater.vercel.app",
        githubUrl: "",
    },
    {
        id: 6,
        title: "Expenses Tracker App",
        description:
            "A cross-platform mobile application built with React Native, Firebase and CSS to help users manage their personal finances. Users can securely sign up and log in through Firebase Authentication, add and categorize expenses, and view their spending habits through interactive bar graphs and charts. It also generates a monthly summary that highlights financial patterns to support informed budgeting decisions, with real-time data sync via Firebase Firestore and a clean, responsive UI.",
        image: expensio,
        tags: ["React Native", "Firebase", "CSS"],
        demoUrl: "",
        githubUrl: "",
    },
    {
        id: 4,
        title: "Library Management System",
        description:
            "Efficiently manage books, readers, and borrowing records. Librarians can add and delete books, while users can browse available books, borrow them, and track their return status. Key features include real-time availability updates, user authentication, and an intuitive admin interface. Built with React on the frontend and Node.js with Express.js on the backend, connected to MongoDB, it provides a seamless, responsive, and scalable solution for modern library operations.",
        image: libraryImg,
        tags: ["MERN", "JWT"],
        demoUrl: "",
        githubUrl: "",
    },
    {
        id: 3,
        title: "Online Bus Reservation Web Application",
        description:
            "An online bus seat reservation web application using Spring Boot for the backend and MySQL as the database. Passengers can search for buses, reserve seats, and receive e-tickets instantly after booking. It also includes a reminder feature that notifies passengers about their upcoming trips.",
        image: onlineBusImg,
        tags: ["Spring Boot", "JWT", "MySQL"],
        demoUrl: "",
        githubUrl: "",
    },
    {
        id: 2,
        title: "Online Watch Store Web Application",
        description:
            "An e-commerce web application built with JSP (JavaServer Pages) for frontend and backend integration. Users can browse watches, add products to the cart, place orders, and manage their accounts seamlessly. Key features include product management, secure user authentication, and order tracking.",
        image: watchStoreImg,
        tags: ["Java", "JSP", "MySQL"],
        demoUrl: "",
        githubUrl: "",
    },
    {
        id: 1,
        title: "Wine Store Management System",
        description:
            "A desktop Wine Store Management System using Java (JavaFX) for the frontend and MySQL as the database. Store owners can manage inventory, track sales, handle customer details, and generate reports efficiently. Its intuitive interface and reliable backend streamline daily operations and improve overall store management.",
        image: wineStoreImg,
        tags: ["Java", "JavaFX", "MySQL"],
        demoUrl: "",
        githubUrl: "",
    },
];

const ProjectCard = ({project}) => {
    const [expanded, setExpanded] = useState(false);
    const hasLinks = project.demoUrl || project.githubUrl;

    return (
        <article className="glass-card card-hover group flex h-full flex-col overflow-hidden text-left">
            <div className="relative aspect-video overflow-hidden bg-muted">
                <img
                    src={project.image}
                    alt={`${project.title} screenshot`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-80"/>
                {project.badge && (
                    <span className="absolute left-3 top-3 rounded-full bg-black/60 px-3 py-1 text-xs font-semibold text-white backdrop-blur-md">
                        {project.badge}
                    </span>
                )}
            </div>

            <div className="flex flex-1 flex-col p-5 sm:p-6">
                <div className="mb-3 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                        <span
                            key={tag}
                            className="rounded-full border border-border bg-secondary px-2.5 py-0.5 text-xs font-medium text-foreground/80"
                        >
                            {tag}
                        </span>
                    ))}
                </div>

                <h3 className="text-lg sm:text-xl font-semibold leading-snug">{project.title}</h3>

                <p
                    className={`mt-2 text-sm leading-relaxed text-muted-foreground ${expanded ? "" : "line-clamp-4"}`}
                >
                    {project.description}
                </p>
                <button
                    type="button"
                    onClick={() => setExpanded((v) => !v)}
                    aria-expanded={expanded}
                    className="mt-2 self-start text-sm font-medium text-primary hover:underline underline-offset-4"
                >
                    {expanded ? "Show less" : "Read more"}
                </button>

                {hasLinks && (
                    <div className="mt-auto flex items-center gap-3 pt-5">
                        {project.demoUrl && (
                            <a
                                href={project.demoUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 rounded-full bg-brand-gradient px-4 py-2 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5"
                            >
                                <ExternalLink size={15}/> Live Demo
                            </a>
                        )}
                        {project.githubUrl && (
                            <a
                                href={project.githubUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 rounded-full border border-border px-4 py-2 text-sm font-semibold transition-colors hover:border-primary/50 hover:text-primary"
                            >
                                <FaGithub size={15}/> Code
                            </a>
                        )}
                    </div>
                )}
            </div>
        </article>
    );
};

export const ProjectSection = () => {
    return (
        <section id="projects" className="relative py-24 md:py-32">
            <div className="container mx-auto">
                <SectionHeading
                    eyebrow="Portfolio"
                    title="Recent"
                    highlight="Projects"
                    description="A selection of projects I've built, each crafted with attention to detail, performance and user experience."
                />

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
                    {projects.map((project, i) => (
                        <Reveal key={project.id} delay={(i % 3) * 120}>
                            <ProjectCard project={project}/>
                        </Reveal>
                    ))}
                </div>

                <Reveal className="mt-12 md:mt-14 flex justify-center">
                    <a className="cosmic-button group" target="_blank" rel="noopener noreferrer" href={PROFILE.github}>
                        <FaGithub size={18}/>
                        Check My GitHub
                        <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1"/>
                    </a>
                </Reveal>
            </div>
        </section>
    );
};
