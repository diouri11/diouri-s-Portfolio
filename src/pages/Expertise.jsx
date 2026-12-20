import { useRef } from "react";
import { ShieldCheck, Code2, Network, Database } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const expertise = [
    {
        icon: ShieldCheck,
        title: "Cybersecurity",
        description:
            "Exploring how systems can be tested, protected and made more resilient.",

        skills: [
            "Web application security & OWASP Top 10",
            "Vulnerability assessment and reconnaissance",
            "Authentication and access control",
            "Security labs and bug bounty practice",
        ],

        tools: [
            "Burp Suite", "Nmap", "Wireshark",
            "OWASP ZAP", "Kali Linux"
        ],

        project: "ReconXI · AI-assisted IDS",
    },

    {
        icon: Code2,
        title: "Full-Stack Development",
        description:
            "Building responsive applications from the user interface to the backend.",

        skills: [
            "Responsive frontend development",
            "Backend development and REST APIs",
            "Authentication and database integration",
            "Dashboard and business applications",
        ],

        tools: [
            "React", "Tailwind CSS", "Laravel",
            "PHP", "Node.js", "FastAPI"
        ],

        project: "Winxo Dashboard",
    },

    {
        icon: Network,
        title: "Systems & Networking",
        description:
            "Understanding how computers communicate and how services operate.",

        skills: [
            "TCP/IP, OSI and network protocols",
            "Routing, switching and VLANs",
            "Linux and network administration fundamentals",
            "DNS, DHCP, SSH and traffic analysis",
        ],

        tools: [
            "Linux", "Wireshark", "Cisco networking", "Docker"
        ],

        project: "Simple Shell · ReconXI",
    },

    {
        icon: Database,
        title: "Software & Databases",
        description:
            "Designing structured data models and maintainable software.",

        skills: [
            "Object-oriented programming",
            "Relational database design and Merise",
            "SQL, PL/SQL, procedures and triggers",
            "Version control and problem solving",
        ],

        tools: [
            "MySQL", "Oracle", "MongoDB",
            "C++", "Python", "Git"
        ],

        project: "Library Management System",
    },
];

export default function Expertise() {

    const section = useRef(null);

    // GSAP animations

    useGSAP(() => {

        const media = gsap.matchMedia();

        media.add("(prefers-reduced-motion: no-preference)", () => {

            section.current
                .querySelectorAll("[data-expertise-card]")
                .forEach(card => {

                    gsap.from(card, {
                        y: 28,
                        opacity: 0.7,
                        duration: 0.8,
                        ease: "power3.out",
                        clearProps: "transform,opacity",

                        scrollTrigger: {
                            trigger: card,
                            start: "top 90%",
                            once: true,
                        },
                    });

                });

        });

        return () => media.revert();

    }, { scope: section });

    return (

        <section
            id="skills"
            ref={section}
            aria-labelledby="expertise-title"
            className="
                mx-auto w-full max-w-content
                px-4 sm:px-8 lg:px-12
                py-section
            "
        >

            {/* Section heading */}

            <div className="
                mb-10 flex flex-col gap-5
                lg:flex-row lg:items-end lg:justify-between
            ">

                <div>

                    <h2
                        id="expertise-title"
                        className="font-heading text-section leading-tight"
                    >
                        Technical
                        <span className="text-accent"> expertise.</span>
                    </h2>

                    <div
                        className="mt-5 h-px w-20 bg-accent"
                        aria-hidden="true"
                    />

                </div>

                <p className="
                    max-w-md text-base sm:text-lg
                    text-muted-foreground
                ">
                    My skills across cybersecurity, software development,
                    networks and data engineering.
                </p>

            </div>

            {/* Expertise cards */}

            <div className="
                grid grid-cols-1
                md:grid-cols-2
                gap-4 lg:gap-6
            ">

                {expertise.map(({
                    icon: Icon,
                    title,
                    description,
                    skills,
                    tools,
                    project
                }) => (

                    <article
                        key={title}
                        data-expertise-card
                        className="
                            group flex h-full min-w-0 flex-col
                            rounded-card border border-border
                            bg-card text-card-foreground
                            p-6 sm:p-9 lg:p-10
                            transition-[border-color,box-shadow]
                            duration-500
                            hover:border-accent/60
                            hover:shadow-card
                        "
                    >

                        {/* Icon */}

                        <div className="
                            mb-7 size-14
                            flex items-center justify-center
                            rounded-button border border-border
                            bg-secondary text-accent
                            transition-colors duration-300
                            group-hover:border-accent
                            group-hover:bg-accent
                            group-hover:text-accent-foreground
                        ">

                            <Icon
                                size={27}
                                strokeWidth={1.5}
                                aria-hidden="true"
                            />

                        </div>

                        {/* Title */}

                        <h3 className="
                            font-heading text-3xl lg:text-4xl
                            leading-tight
                        ">
                            {title}
                        </h3>

                        <p className="mt-3 text-muted-foreground">
                            {description}
                        </p>

                        {/* Skills */}

                        <ul className="mt-7 space-y-3">

                            {skills.map(skill => (

                                <li
                                    key={skill}
                                    className="
                                        flex items-start gap-3
                                        text-sm sm:text-base
                                    "
                                >

                                    <span
                                        aria-hidden="true"
                                        className="
                                            mt-2 size-1.5 shrink-0
                                            rounded-full bg-accent
                                        "
                                    />

                                    <span>{skill}</span>

                                </li>

                            ))}

                        </ul>

                        {/* Technologies */}

                        <div className="mt-auto pt-8">

                            <div className="
                                flex flex-wrap gap-2
                                border-t border-border pt-6
                            ">

                                {tools.map(tool => (

                                    <span key={tool} className="badge">
                                        {tool}
                                    </span>

                                ))}

                            </div>

                            {/* Related project */}

                            <p className="mt-6 text-sm text-muted-foreground">

                                <span className="font-semibold text-foreground">
                                    Applied in:
                                </span>
                                {" "}{project}

                            </p>

                        </div>

                    </article>

                ))}

            </div>

        </section>

    );
}