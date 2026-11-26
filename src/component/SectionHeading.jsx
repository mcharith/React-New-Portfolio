import {Reveal} from "@/component/Reveal.jsx";

export const SectionHeading = ({eyebrow, title, highlight, description}) => (
    <Reveal className="mx-auto mb-12 md:mb-16 max-w-2xl text-center">
        {eyebrow && (
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                {eyebrow}
            </span>
        )}
        <h2 className="mt-4 text-balance text-3xl sm:text-4xl md:text-5xl font-bold">
            {title} {highlight && <span className="text-gradient">{highlight}</span>}
        </h2>
        {description && (
            <p className="mt-4 text-pretty text-base sm:text-lg text-muted-foreground leading-relaxed">
                {description}
            </p>
        )}
    </Reveal>
);
