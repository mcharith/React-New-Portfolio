import {useEffect, useState} from "react";
import {BadgeCheck, Maximize2, X} from "lucide-react";
import Sololearn_Java from "@/assets/certificates/551b6764-3aa6-4617-8a4d-03b6d6ab194d.jpg";
import Sololearn_web_dev from "@/assets/certificates/62ebd1fb-1dce-49f4-a3bf-4fcf9cfa63a6.jpg";
import hackerRank_se_intern from "@/assets/certificates/hackerrank-se-intern.webp";
import {SectionHeading} from "@/component/SectionHeading.jsx";
import {Reveal} from "@/component/Reveal.jsx";

const certificates = [
    {id: 1, image: Sololearn_Java, title: "Java Programming", issuer: "SoloLearn"},
    {id: 2, image: Sololearn_web_dev, title: "Web Development", issuer: "SoloLearn"},
    {id: 3, image: hackerRank_se_intern, title: "Software Engineering Intern", issuer: "HackerRank"},
];

const Lightbox = ({certificate, onClose}) => {
    useEffect(() => {
        const onKey = (e) => e.key === "Escape" && onClose();
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        window.addEventListener("keydown", onKey);
        return () => {
            document.body.style.overflow = previousOverflow;
            window.removeEventListener("keydown", onKey);
        };
    }, [onClose]);

    return (
        <div
            role="dialog"
            aria-modal="true"
            aria-label={`${certificate.title} certificate`}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm animate-fade-in"
            onClick={onClose}
        >
            <button
                type="button"
                onClick={onClose}
                autoFocus
                aria-label="Close"
                className="absolute right-4 top-4 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
            >
                <X size={22}/>
            </button>
            <figure className="max-h-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
                <img
                    src={certificate.image}
                    alt={`${certificate.title} certificate from ${certificate.issuer}`}
                    className="max-h-[80vh] w-auto rounded-xl object-contain shadow-2xl"
                />
                <figcaption className="mt-3 text-center text-sm text-white/80">
                    {certificate.title} · {certificate.issuer}
                </figcaption>
            </figure>
        </div>
    );
};

export const CertificationSections = () => {
    const [selected, setSelected] = useState(null);

    return (
        <section id="certificates" className="relative py-24 md:py-32 bg-secondary/40">
            <div className="container mx-auto">
                <SectionHeading
                    eyebrow="Achievements"
                    title="My"
                    highlight="Certificates"
                    description="Professional certificates showcasing my skills and achievements across various technologies and development areas."
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
                    {certificates.map((certificate, i) => (
                        <Reveal key={certificate.id} delay={i * 120}>
                            <button
                                type="button"
                                onClick={() => setSelected(certificate)}
                                className="glass-card card-hover group block w-full overflow-hidden text-left"
                                aria-label={`View ${certificate.title} certificate`}
                            >
                                <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                                    <img
                                        src={certificate.image}
                                        alt=""
                                        loading="lazy"
                                        className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                                    />
                                    <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition-colors duration-300 group-hover:bg-black/40">
                                        <span className="flex items-center gap-2 rounded-full bg-white/90 px-4 py-2 text-sm font-medium text-black opacity-0 transition-all duration-300 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0">
                                            <Maximize2 size={14}/> View
                                        </span>
                                    </div>
                                </div>

                                <div className="flex items-start gap-3 p-5">
                                    <BadgeCheck className="mt-0.5 h-5 w-5 shrink-0 text-primary"/>
                                    <div>
                                        <h3 className="font-semibold leading-snug">{certificate.title}</h3>
                                        <p className="mt-0.5 text-sm text-muted-foreground">{certificate.issuer}</p>
                                    </div>
                                </div>
                            </button>
                        </Reveal>
                    ))}
                </div>
            </div>

            {selected && <Lightbox certificate={selected} onClose={() => setSelected(null)}/>}
        </section>
    );
};
