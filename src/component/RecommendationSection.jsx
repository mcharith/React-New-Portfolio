import {Quote} from "lucide-react";
import mr_chandula from "@/assets/recommendations/IMG_7174.jpg";
import {SectionHeading} from "@/component/SectionHeading.jsx";
import {Reveal} from "@/component/Reveal.jsx";
import {cn} from "@/lib/util.js";

// Set `image` to an imported photo to show it; otherwise initials are shown.
const recommendations = [
    {
        initials: "CN",
        image: mr_chandula,
        name: "Chandula Nanayakkara",
        role: "Chief Executive Officer",
        company: "All In One Holdings (PVT) LTD",
        tag: "CEO",
        quote:
            "We are truly fortunate that your first corporate and professional experience began with our company, because we genuinely believe that one day you will rise to the top of this industry and accomplish remarkable things within the tech sector. You are an honest, dedicated, and hardworking individual, and those qualities will help you achieve many milestones in the future.",
    },
    {
        initials: "AP",
        image: null,
        name: "Achintha Pasindu",
        role: "Chief Technology Officer",
        company: "All In One Holdings (PVT) LTD",
        tag: "CTO",
        quote:
            "Throughout your internship, you consistently demonstrated exceptional technical expertise, a sharp problem-solving mindset, and an unwavering commitment to delivering high-quality software solutions. Beyond your technical accomplishments, what truly sets you apart is your character: honest, hardworking, and deeply dedicated. The level of maturity, responsibility, and professionalism you brought to every task exceeded our expectations.",
    },
    {
        initials: "KR",
        image: null,
        name: "Kanchana Ranathunga",
        role: "Project Manager & Supervisor",
        company: "All In One Holdings (PVT) LTD",
        tag: "Project Manager",
        quote:
            "Throughout the internship period, you consistently demonstrated outstanding technical skills, professionalism, dedication, and enthusiasm toward learning and teamwork. Your contributions to the Bar System and the Panagoda Funerals Booking Portal were particularly noteworthy. Your overall performance exceeded expectations, and I highly recommend you for future opportunities in Software Engineering.",
    },
];

export const RecommendationSection = () => {
    return (
        <section id="recommendations" className="relative py-24 md:py-32">
            <div className="container mx-auto">
                <SectionHeading
                    eyebrow="Testimonials"
                    title="What They Said About"
                    highlight="Me"
                    description="Kind words from the people I've worked with during my time in the industry."
                />

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
                    {recommendations.map((rec, i) => (
                        <Reveal
                            key={rec.name}
                            delay={i * 120}
                            className={cn(i === recommendations.length - 1 && "md:col-span-2 lg:col-span-1")}
                        >
                            <figure className="glass-card card-hover flex h-full flex-col p-6 sm:p-7 text-left">
                                <div className="mb-5 flex items-center justify-between gap-3">
                                    <span className="rounded-full border border-primary/25 bg-primary/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-primary">
                                        {rec.tag}
                                    </span>
                                    <Quote className="h-8 w-8 shrink-0 text-primary/30" aria-hidden="true"/>
                                </div>

                                <blockquote className="flex-1 text-sm sm:text-[15px] leading-relaxed text-muted-foreground">
                                    &ldquo;{rec.quote}&rdquo;
                                </blockquote>

                                <figcaption className="mt-6 flex items-center gap-3 border-t border-border/70 pt-5">
                                    <div className="shrink-0 rounded-full bg-brand-gradient p-[2px]">
                                        <div className="h-12 w-12 overflow-hidden rounded-full bg-background">
                                            {rec.image ? (
                                                <img
                                                    src={rec.image}
                                                    alt={rec.name}
                                                    loading="lazy"
                                                    className="h-full w-full object-cover"
                                                />
                                            ) : (
                                                <div className="flex h-full w-full items-center justify-center bg-brand-gradient text-sm font-semibold text-white">
                                                    {rec.initials}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                    <div className="min-w-0">
                                        <div className="font-semibold">{rec.name}</div>
                                        <div className="text-xs text-muted-foreground">{rec.role}</div>
                                        <div className="text-xs text-muted-foreground/80">{rec.company}</div>
                                    </div>
                                </figcaption>
                            </figure>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
};
