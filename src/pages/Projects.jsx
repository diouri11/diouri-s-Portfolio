import { useRef, useState } from "react";
import {
    Radar, ShieldCheck, LayoutDashboard, Terminal, Database,
    ArrowRight, ArrowUpRight, Layers,
} from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);


const projects = [
    {
        id: "reconxi",
        title: "ReconXI",
        category: "Cybersecurity",
        icon: Radar,
        summary: "A modular reconnaissance toolkit for gathering DNS and HTTP information during authorized security assessments.",
        stack: ["Python", "HTTPX", "DNS"],
        features: ["Modular DNS lookups", "HTTP status and response-time probing", "Structured scan results"],
        flow: ["Domain", "DNS & HTTP modules", "Scan results"],
        image: null,
        github: null,
        demo: null,
    },
    {
        id: "ids",
        title: "AI Intrusion Detection System",
        category: "AI & Security",
        icon: ShieldCheck,
        summary: "An academic machine-learning project exploring the detection and classification of malicious web traffic.",
        stack: ["Python", "FastAPI", "Scikit-learn", "SQLite"],
        features: ["Web traffic feature extraction", "Random Forest classification", "Detection and alert storage"],
        flow: ["Web traffic", "ML classifier", "Alert database"],
        image: null,
        github: null,
        demo: null,
    },
    {
        id: "winxo",
        title: "Winxo fleet management ",
        category: "Full-Stack",
        icon: LayoutDashboard,
        summary: "A full-stack management dashboard for service stations and payment terminals developed during my internship.",
        stack: ["React", "Laravel", "MySQL"],
        features: ["Station and terminal management", "Search, filtering and charts", "Role-based access and data exports"],
        flow: ["React dashboard", "Laravel API", "MySQL database"],
        image: null,
        github: null,
        demo: null,
    },
    {
        id: "shell",
        title: "Simple Shell",
        category: "Systems",
        icon: Terminal,
        summary: "A command-line interpreter written in C to explore process execution and UNIX system fundamentals.",
        stack: ["C", "Linux", "Git"],
        features: ["Command parsing and execution", "PATH resolution and built-in commands", "Signal and error handling"],
        flow: ["User command", "Parser & execution", "Process output"],
        image: null,
        github: null,
        demo: null,
    },
    {
        id: "library management",
        title: "Library Management System",
        category: "Full-Stack",
        icon: Database,
        summary: "A web application for managing library records with database-backed operations and user authentication.",
        stack: ["PHP", "MySQL", "Bootstrap"],
        features: ["Book and record management", "Session-based authentication", "Database operations using PDO"],
        flow: ["Web interface", "PHP & PDO", "MySQL database"],
        image: null,
        github: null,
        demo: null,
    },
    {
        id: "MeatPrd",
        title: "Meat Productivity gestion  ",
        category: "Full-Stack",
        icon: LayoutDashboard,
        summary: "A full-stack project exploring new ideas and approaches.",
        stack: ["Research", "Design", "Prototyping"],
        features: ["Idea exploration", "Design thinking", "Prototyping"],
        flow: ["Idea generation", "Design process", "Prototyping"],
        image: null,
        github: null,
        demo: null,
    }
];

const categories = ["All", ...new Set(projects.map(project => project.category))];

function ProjectPreview({ project }) {
    const Icon = project.icon;

    if (project.image) {
        return (
            <div className="overflow-hidden rounded-card border border-border bg-secondary">
                <img
                    src={project.image}
                    alt={project.title + " interface"}
                    className="aspect-video w-full object-contain"
                    loading="lazy"
                />
            </div>
        );
    }

    // A conceptual diagram, not a fabricated screenshot or live system.
    return (
        <div
            className="relative isolate overflow-hidden rounded-card border border-[#65444a] bg-[#201b1d] p-5 text-[#f0ebe3] sm:p-8"
            style={{
                backgroundImage: "radial-gradient(ellipse at top right, #722f3750, transparent 65%), linear-gradient(#ffffff09 1px, transparent 1px), linear-gradient(90deg, #ffffff09 1px, transparent 1px)",
                backgroundSize: "auto, 32px 32px, 32px 32px",
            }}
        >
            <div className="mb-8 flex items-center justify-between gap-4">
                <span className="flex items-center gap-2 font-code text-xs text-[#c8b49a]">
                    <Layers size={16} aria-hidden="true" /> Project architecture
                </span>
                <Icon size={24} strokeWidth={1.4} className="text-[#d0808b]" aria-hidden="true" />
            </div>

            <div className="mx-auto flex min-h-40 flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
                {project.flow.map((stage, index) => (
                    <div key={stage} className="contents">
                        {index > 0 && (
                            <ArrowRight size={18} className="mx-auto shrink-0 rotate-90 text-[#d0808b] sm:rotate-0" aria-hidden="true" />
                        )}
                        <div className="flex min-w-0 flex-1 items-center justify-center rounded-button border border-[#d0808b]/40 bg-[#30262a]/90 px-3 py-5 text-center font-code text-xs leading-relaxed shadow-[0_0_24px_#722f3730] sm:min-h-24">
                            {stage}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default function Projects() {
    const [filter, setFilter] = useState("All");
    const [selectedId, setSelectedId] = useState(projects[0].id);
    const panel = useRef(null);

    const visibleProjects = projects.filter(project =>
        filter === "All" || project.category === filter
    );

    const active = visibleProjects.find(project => project.id === selectedId)
        || visibleProjects[0];

    function changeFilter(category) {
        setFilter(category);
        if (category !== "All" && active.category !== category) {
            setSelectedId(projects.find(project => project.category === category).id);
        }
    }

    useGSAP(() => {
        const media = gsap.matchMedia();

        media.add("(prefers-reduced-motion: no-preference)", () => {
            gsap.from(panel.current, {
                y: 14,
                opacity: 0.65,
                duration: 0.45,
                ease: "power3.out",
                clearProps: "transform,opacity",
            });
        });

        return () => media.revert();
    }, { dependencies: [active.id], revertOnUpdate: true, scope: panel });

    return (
        <section
            id="projects"
            aria-labelledby="projects-title"
            className="mx-auto w-full max-w-content px-4 py-section sm:px-8 lg:px-12"
        >
            <div className="mb-9 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
                <div>
                    <h2 id="projects-title" className="font-heading text-section leading-tight">
                        Selected <span className="text-accent">projects.</span>
                    </h2>
                    <div className="mt-5 h-px w-20 bg-accent" aria-hidden="true" />
                </div>
                <p className="max-w-md text-muted-foreground">
                    Explore my work in cybersecurity, software engineering and intelligent systems.
                </p>
            </div>

            {/* Filter by project category */}
            <div className="mb-5 flex flex-wrap gap-2" role="group" aria-label="Project categories">
                {categories.map(category => (
                    <button
                        type="button"
                        key={category}
                        onClick={() => changeFilter(category)}
                        aria-pressed={filter === category}
                        className={`rounded-full border px-4 py-2 text-xs font-semibold transition-colors duration-300 sm:text-sm
                            ${filter === category
                                ? "border-accent bg-accent text-accent-foreground"
                                : "border-border bg-card text-muted-foreground hover:border-accent hover:text-accent"}`}
                    >
                        {category}
                    </button>
                ))}
            </div>

            <div className="grid min-w-0 gap-4 lg:grid-cols-[minmax(230px,1fr)_minmax(0,2.4fr)] lg:gap-6">
                {/* Project selector */}
                <aside aria-label="Choose a project" className="flex min-w-0 items-stretch gap-3 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0">
                    {visibleProjects.map(project => {
                        const Icon = project.icon;
                        const isActive = project.id === active.id;

                        return (
                            <button
                                type="button"
                                key={project.id}
                                onClick={() => setSelectedId(project.id)}
                                aria-pressed={isActive}
                                aria-controls="selected-project"
                                className={`group flex w-[230px] shrink-0 items-center gap-3 rounded-card border p-4 text-left transition-colors duration-300 lg:w-full
                                    ${isActive
                                        ? "border-accent bg-secondary"
                                        : "border-border bg-card hover:border-accent/60"}`}
                            >
                                <span className={`flex size-11 shrink-0 items-center justify-center rounded-button border transition-colors
                                    ${isActive ? "border-accent bg-accent text-accent-foreground" : "border-border text-accent"}`}>
                                    <Icon size={21} strokeWidth={1.5} aria-hidden="true" />
                                </span>
                                <span className="min-w-0 flex-1">
                                    <span className="block text-sm font-semibold leading-snug">{project.title}</span>
                                    <span className="mt-1 block text-xs text-muted-foreground">{project.category}</span>
                                </span>
                                <ArrowRight aria-hidden="true" size={17} className={isActive ? "shrink-0 text-accent" : "shrink-0 text-muted-foreground group-hover:text-accent"} />
                            </button>
                        );
                    })}
                </aside>

                {/* Active project details */}
                <article
                    id="selected-project"
                    ref={panel}
                    aria-labelledby="active-project-title"
                    className="min-w-0 rounded-card border border-border bg-card p-5 text-card-foreground shadow-card sm:p-8"
                >
                    <ProjectPreview project={active} />

                    <div className="mt-7">
                        <p className="font-code text-xs uppercase tracking-widest text-accent">{active.category}</p>
                        <h3 id="active-project-title" className="mt-2 font-heading text-4xl leading-tight sm:text-5xl">
                            {active.title}
                        </h3>
                        <p className="mt-4 max-w-2xl text-muted-foreground">{active.summary}</p>

                        <h4 className="mt-7 text-sm font-semibold">Key features</h4>
                        <ul className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
                            {active.features.map(feature => (
                                <li key={feature} className="flex items-start gap-2">
                                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                                    {feature}
                                </li>
                            ))}
                        </ul>

                        <div className="mt-7 flex flex-wrap gap-2 border-t border-border pt-5">
                            {active.stack.map(tech => <span key={tech} className="badge">{tech}</span>)}
                        </div>

                        {(active.github || active.demo) && (
                            <div className="mt-6 flex flex-wrap gap-3">
                                {active.github && (
                                    <a className="btn-outline" href={active.github} target="_blank" rel="noopener noreferrer">
                                        <Terminal size={18} aria-hidden="true" /> Source code
                                    </a>
                                )}
                                {active.demo && (
                                    <a className="btn-burgundy" href={active.demo} target="_blank" rel="noopener noreferrer">
                                        Live demo <ArrowUpRight size={18} aria-hidden="true" />
                                    </a>
                                )}
                            </div>
                        )}
                    </div>
                </article>
            </div>
        </section>
    );
}
