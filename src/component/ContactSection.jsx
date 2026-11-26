import {useState} from "react";
import {CheckCircle2, AlertCircle, Loader2, Mail, MapPin, Phone, Send} from "lucide-react";
import {cn} from "@/lib/util.js";
import {SectionHeading} from "@/component/SectionHeading.jsx";
import {Reveal} from "@/component/Reveal.jsx";
import {PROFILE, SOCIALS} from "@/lib/constants.js";

// Web3Forms access keys are designed to be public (they only allow sending to your inbox).
const WEB3FORMS_KEY = "5a1880cf-6c48-4d47-a3b5-49a7387668e0";

const contactInfo = [
    {icon: Mail, label: "Email", value: PROFILE.email, href: `mailto:${PROFILE.email}`},
    {icon: Phone, label: "Phone", value: PROFILE.phoneDisplay, href: `tel:${PROFILE.phone}`},
    {icon: MapPin, label: "Location", value: PROFILE.location},
];

const validate = (formData) => {
    const errors = {};
    const name = formData.get("name")?.trim();
    const email = formData.get("email")?.trim();
    const message = formData.get("message")?.trim();

    if (!name) errors.name = "Name is required.";
    if (!email) errors.email = "Email is required.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = "Please enter a valid email address.";
    if (!message) errors.message = "Message cannot be empty.";

    return errors;
};

const Field = ({id, label, error, as: Tag = "input", ...props}) => (
    <div>
        <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-left">
            {label}
        </label>
        <Tag
            id={id}
            name={id}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? `${id}-error` : undefined}
            className={cn(
                "w-full rounded-xl border bg-background/60 px-4 py-3 text-base sm:text-sm placeholder:text-muted-foreground/70",
                "transition-colors focus:outline-none focus:ring-2",
                error ? "border-red-500 focus:ring-red-500/40" : "border-border focus:border-primary focus:ring-primary/25",
                Tag === "textarea" && "resize-none"
            )}
            {...props}
        />
        {error && (
            <p id={`${id}-error`} className="mt-1.5 text-xs text-red-500 text-left">
                {error}
            </p>
        )}
    </div>
);

export const ContactSection = () => {
    const [isLoading, setIsLoading] = useState(false);
    const [errors, setErrors] = useState({});
    const [status, setStatus] = useState(null); // { type: "success" | "error", message }

    const clearError = (field) => {
        if (errors[field]) setErrors((prev) => ({...prev, [field]: ""}));
    };

    const onSubmit = async (event) => {
        event.preventDefault();
        const form = event.currentTarget;
        const formData = new FormData(form);

        const validationErrors = validate(formData);
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            setStatus(null);
            form.querySelector(`[name="${Object.keys(validationErrors)[0]}"]`)?.focus();
            return;
        }

        setErrors({});
        setStatus(null);
        setIsLoading(true);

        formData.append("access_key", WEB3FORMS_KEY);
        formData.append("subject", `New portfolio message from ${formData.get("name")}`);

        try {
            const res = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                headers: {"Content-Type": "application/json", Accept: "application/json"},
                body: JSON.stringify(Object.fromEntries(formData)),
            });
            const data = await res.json();

            if (data.success) {
                setStatus({type: "success", message: "Thanks for reaching out! I'll get back to you soon."});
                form.reset();
            } else {
                setStatus({type: "error", message: "Something went wrong. Please try again."});
            }
        } catch (error) {
            console.error(error);
            setStatus({type: "error", message: "Unable to send your message right now. Please try again later."});
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <section id="contact" className="relative py-24 md:py-32 bg-secondary/40">
            <div className="container mx-auto">
                <SectionHeading
                    eyebrow="Contact"
                    title="Get In"
                    highlight="Touch"
                    description="Have a project in mind or want to collaborate? Feel free to reach out. I'm always open to discussing new opportunities."
                />

                <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 lg:gap-8">
                    <Reveal className="lg:col-span-2 flex flex-col gap-4">
                        {contactInfo.map(({icon: Icon, label, value, href}) => {
                            const Wrapper = href ? "a" : "div";
                            return (
                                <Wrapper
                                    key={label}
                                    href={href}
                                    className={cn(
                                        "glass-card flex items-center gap-4 p-4 sm:p-5 text-left",
                                        href && "card-hover"
                                    )}
                                >
                                    <span className="icon-badge h-12 w-12">
                                        <Icon size={20}/>
                                    </span>
                                    <span className="min-w-0">
                                        <span className="block text-xs font-medium uppercase tracking-wider text-muted-foreground">
                                            {label}
                                        </span>
                                        <span className="block text-sm sm:text-base font-medium [overflow-wrap:anywhere]">{value}</span>
                                    </span>
                                </Wrapper>
                            );
                        })}

                        <div className="glass-card p-5 text-left">
                            <h3 className="font-sans text-sm font-semibold">Connect With Me</h3>
                            <div className="mt-3 flex gap-3">
                                {SOCIALS.map(({name, href, icon: Icon}) => (
                                    <a
                                        key={name}
                                        href={href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={name}
                                        className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-background/60 text-foreground/70 transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:text-primary"
                                    >
                                        <Icon size={18}/>
                                    </a>
                                ))}
                            </div>
                        </div>
                    </Reveal>

                    <Reveal delay={120} className="lg:col-span-3">
                        <div className="glass-card p-6 sm:p-8">
                            <h3 className="text-xl sm:text-2xl font-semibold text-left">Send a Message</h3>
                            <p className="mt-1 text-sm text-muted-foreground text-left">
                                I usually reply within a day or two.
                            </p>

                            <form className="mt-6 space-y-5" onSubmit={onSubmit} noValidate>
                                {/* Honeypot field for spam bots (Web3Forms) */}
                                <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off"/>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                    <Field
                                        id="name"
                                        label="Your Name"
                                        placeholder="John Doe"
                                        autoComplete="name"
                                        error={errors.name}
                                        onChange={() => clearError("name")}
                                    />
                                    <Field
                                        id="email"
                                        type="email"
                                        label="Your Email"
                                        placeholder="john@example.com"
                                        autoComplete="email"
                                        error={errors.email}
                                        onChange={() => clearError("email")}
                                    />
                                </div>
                                <Field
                                    id="message"
                                    as="textarea"
                                    rows={5}
                                    label="Your Message"
                                    placeholder="Tell me about your project..."
                                    error={errors.message}
                                    onChange={() => clearError("message")}
                                />

                                {status && (
                                    <div
                                        role="status"
                                        className={cn(
                                            "flex items-start gap-2 rounded-xl border px-4 py-3 text-sm text-left",
                                            status.type === "success"
                                                ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                                                : "border-red-500/30 bg-red-500/10 text-red-600 dark:text-red-400"
                                        )}
                                    >
                                        {status.type === "success"
                                            ? <CheckCircle2 size={18} className="mt-0.5 shrink-0"/>
                                            : <AlertCircle size={18} className="mt-0.5 shrink-0"/>}
                                        {status.message}
                                    </div>
                                )}

                                <button
                                    type="submit"
                                    disabled={isLoading}
                                    className="cosmic-button w-full disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0"
                                >
                                    {isLoading ? (
                                        <>
                                            <Loader2 size={18} className="animate-spin"/>
                                            Sending...
                                        </>
                                    ) : (
                                        <>
                                            <Send size={18}/>
                                            Send Message
                                        </>
                                    )}
                                </button>
                            </form>
                        </div>
                    </Reveal>
                </div>
            </div>
        </section>
    );
};
