import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useRef } from "react";
import { ArrowDown, ArrowUpRight, Download } from "lucide-react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const details = [
    {
        label: "Education",
        title: "Computer science & networking",
        description: "Engineering student at EMSI, with a background in full-stack web development from CMC Casablanca.",
    },
    {
        label: "Focus",
        title: "Cybersecurity & software",
        description: "Web application security, networks, Linux, and the development of secure full-stack applications.",
    },
    {
        label: "Ambition",
        title: "Build with purpose",
        description: "Create meaningful software that combines thoughtful design, reliable engineering, and security.",
    },
];

export default function Home({
    portrait = `${import.meta.env.BASE_URL}portrait.jpg`,
    cv = `${import.meta.env.BASE_URL}cv.pdf`,
}) {
    const container = useRef(null);

    useGSAP(() => {
        const media = gsap.matchMedia();
        const heroCards = container.current.querySelectorAll("[data-hero-card]");
        const aboutCard = container.current.querySelector("[data-about-card]");

        media.add("(prefers-reduced-motion: no-preference)", () => {
            gsap.from(heroCards, {
                y: 28,
                opacity: 0,
                duration: 0.9,
                stagger: 0.15,
                ease: "power3.out",
                clearProps: "transform,opacity",
            });

            gsap.from(aboutCard, {
                y: 40,
                opacity: 0,
                duration: 0.85,
                ease: "power3.out",
                clearProps: "transform,opacity",
                scrollTrigger: {
                    trigger: aboutCard,
                    start: "top 92%",
                    once: true,
                },
            });
        });

        return () => media.revert();
    }, { scope: container });

    return (
        <div ref={container} className="mx-auto w-full max-w-content px-4 sm:px-8 lg:px-12">
            {/* Portrait and profile */}
            <section id="home" aria-labelledby="home-title" className="pb-8 pt-28 lg:pt-32">
                <div className="grid gap-4 lg:grid-cols-[0.9fr_1.1fr] lg:gap-6">
                    <div data-hero-card className="relative min-w-0 overflow-hidden rounded-card bg-secondary aspect-[4/5] sm:aspect-[5/4] lg:aspect-auto lg:min-h-[min(680px,78dvh)]">
                        <img
                            src={portrait}
                            alt="Portrait of Adam Diouri"
                            fetchPriority="high"
                            className="absolute inset-0 size-full object-cover object-[50%_35%]"
                        />
                    </div>

                    <article data-hero-card className="flex min-w-0 flex-col justify-between gap-12 rounded-card border border-border bg-card p-7 text-card-foreground sm:p-12 xl:p-16">
                        <div>
                            <p className="font-code text-xs uppercase tracking-[0.18em] text-accent">
                                Software engineering & cybersecurity
                            </p>
                            <h1 id="home-title" className="mt-8 font-heading text-[clamp(3.5rem,7.5vw,7rem)] leading-[0.85] font-medium tracking-editorial">
                                Adam<br />
                                <span className="text-primary">Diouri</span><span className="text-accent">.</span>
                            </h1>
                            <div className="my-8 h-px w-16 bg-accent" />
                            <p className="max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg">
                                I'm a computer science and networking student passionate about building secure, functional, and thoughtfully designed digital experiences.
                            </p>
                        </div>

                        <div className="flex flex-col gap-6">
                            <div className="flex flex-wrap gap-3">
                                <a href="#projects" className="btn-burgundy">
                                    Explore my work <ArrowUpRight size={17} aria-hidden="true" />
                                </a>
                                <a href={cv} download className="btn-outline">
                                    Download CV <Download size={17} aria-hidden="true" />
                                </a>
                            </div>
                            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-5">
                                <span className="font-code text-xs text-muted-foreground">Based in Morocco</span>
                                <a href="#about" className="inline-flex items-center gap-2 text-sm text-accent hover:underline underline-offset-4">
                                    More about me <ArrowDown size={15} aria-hidden="true" />
                                </a>
                            </div>
                        </div>
                    </article>
                </div>
            </section>

            {/* The next large card */}
            <section id="about" aria-labelledby="about-title" className="py-4 lg:py-6">
                <article data-about-card className="min-h-[520px] rounded-card border border-border bg-secondary p-7 text-secondary-foreground sm:p-12 xl:p-16">
                    <div className="grid items-start gap-8 lg:grid-cols-[1fr_0.9fr] lg:gap-16">
                        <div>
                            <p className="font-code text-xs uppercase tracking-luxury text-accent">About me</p>
                            <h2 id="about-title" className="mt-6 font-heading text-section leading-[0.96] font-medium tracking-editorial">
                                Curious by nature.<br />
                                <span className="text-primary">Driven by purpose.</span>
                            </h2>
                        </div>
                        <p className="max-w-xl self-end text-base leading-relaxed text-muted-foreground sm:text-lg">
                            My journey started in full-stack development and grew into a deeper interest in how systems work, how they can be protected, and how thoughtful technology can solve real problems.
                        </p>
                    </div>
                    <div className="mt-12 grid gap-7 border-t border-border pt-8 md:grid-cols-3 md:divide-x md:divide-border">
                        {details.map((detail) => (
                            <div key={detail.label} className="min-w-0 md:pr-6">
                                <p className="font-code text-xs uppercase tracking-widest text-accent">{detail.label}</p>
                                <h3 className="mt-4 font-heading text-3xl leading-tight text-foreground">{detail.title}</h3>
                                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{detail.description}</p>
                            </div>
                        ))}
                    </div>
                    <a href="#projects" className="mt-10 inline-flex items-center gap-2 text-sm font-semibold text-accent hover:underline underline-offset-4">
                        Discover my projects <ArrowUpRight size={17} aria-hidden="true" />
                    </a>
                </article>
            </section>
        </div>
    );
}
