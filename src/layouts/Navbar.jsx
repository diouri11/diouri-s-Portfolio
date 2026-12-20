import { useState, useEffect } from "react";
import {
    Sun,
    Moon,
    Menu,
    X,
    ArrowUpRight
} from "lucide-react";

const links = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Expertise", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" }
];

export default function Navbar() {

    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [activeSection, setActiveSection] = useState("home");

    const [isDark, setIsDark] = useState(() =>
        document.documentElement.classList.contains("dark")
    );

    /* =========================
       THEME MANAGEMENT
    ========================= */

    function toggleTheme() {

        const nextTheme = !isDark;

        document.documentElement.classList.toggle(
            "dark",
            nextTheme
        );

        try {
            localStorage.setItem(
                "theme",
                nextTheme ? "dark" : "light"
            );
        } catch {
            // Theme still works without localStorage.
        }

        setIsDark(nextTheme);
    }

    /* =========================
       SCROLL & ACTIVE SECTION
    ========================= */

    useEffect(() => {

        function handleScroll() {

            setScrolled(window.scrollY > 40);

            const sections = links
                .map(link =>
                    document.querySelector(link.href)
                )
                .filter(Boolean);

            let current = "home";

            sections.forEach(section => {

                if (section.getBoundingClientRect().top <= 150) {
                    current = section.id;
                }

            });

            setActiveSection(current);
        }

        handleScroll();

        window.addEventListener("scroll", handleScroll, {
            passive: true
        });

        return () =>
            window.removeEventListener("scroll", handleScroll);

    }, []);

    /* =========================
       CLOSE MOBILE MENU
    ========================= */

    useEffect(() => {

        function handleKeyDown(event) {

            if (event.key === "Escape") {
                setIsOpen(false);
            }
        }

        window.addEventListener("keydown", handleKeyDown);

        return () =>
            window.removeEventListener("keydown", handleKeyDown);

    }, []);

    return (

        <header
            className={`
                fixed inset-x-0 top-0 z-50
                transition-all duration-500 ease-luxury
                ${scrolled ? "px-4 pt-3" : "px-0 pt-0"}
            `}
        >

            <nav
                aria-label="Main navigation"
                className={`
                    relative mx-auto max-w-content
                    transition-all duration-500 ease-luxury

                    ${scrolled
                        ? `
                            bg-navbar backdrop-blur-xl
                            border border-border
                            rounded-2xl shadow-card
                        `
                        : `
                            bg-background/90 backdrop-blur-md
                            border-b border-border/50
                        `
                    }
                `}
            >

                <div className="
                    flex items-center justify-between
                    h-20 px-5 md:px-8 lg:px-12
                ">

                    {/* ================= LOGO ================= */}

                    <a
                        href="#home"
                        aria-label="Adam Diouri — Home"
                        onClick={() => setIsOpen(false)}
                        className="group flex items-center gap-3"
                    >

                        <div className="
                            size-11 flex items-center justify-center
                            bg-burgundy text-white
                            rounded-button
                            transition-transform duration-500
                            group-hover:-rotate-6
                        ">

                            <span className="
                                font-heading text-1x1 font-bold
                            ">
                                011
                            </span>

                        </div>

                        <div className="hidden sm:flex flex-col">

                            <span className="
                                font-heading text-xl
                                font-bold leading-none
                                tracking-tight
                            ">
                                Diouri<span className="text-accent"> Adam</span>.
                            </span>

                            <span className="
                                font-code text-[9px]
                                uppercase tracking-[0.2em]
                                text-muted-foreground mt-1
                            ">
                                Developer & Security
                            </span>

                        </div>

                    </a>

                    {/* ================= DESKTOP LINKS ================= */}

                    <div className="
                        hidden lg:flex items-center gap-9
                    ">

                        {links.map((link, index) => {

                            const isActive =
                                activeSection === link.href.slice(1);

                            return (

                                <a
                                    key={link.name}
                                    href={link.href}
                                    aria-current={
                                        isActive ? "location" : undefined
                                    }
                                    className={`
                                        relative group
                                        flex items-center gap-1
                                        text-sm font-medium
                                        transition-colors duration-300

                                        ${isActive
                                            ? "text-accent"
                                            : `
                                                text-muted-foreground
                                                hover:text-foreground
                                            `
                                        }
                                    `}
                                >

                                    <span className="
                                        font-code text-[9px]
                                        text-accent opacity-70
                                    ">
                                        0{index + 1}.
                                    </span>

                                    {link.name}

                                    <span
                                        className={`
                                            absolute left-0 -bottom-2
                                            h-px bg-accent
                                            transition-all duration-500
                                            ease-luxury

                                            ${isActive
                                                ? "w-full"
                                                : "w-0 group-hover:w-full"
                                            }
                                        `}
                                    />

                                </a>

                            );

                        })}

                    </div>

                    {/* ================= ACTIONS ================= */}

                    <div className="flex items-center gap-3">

                        {/* Theme toggle */}

                        <button
                            type="button"
                            onClick={toggleTheme}
                            aria-label={
                                isDark
                                    ? "Switch to light mode"
                                    : "Switch to dark mode"
                            }
                            className="
                                relative size-11 overflow-hidden
                                flex items-center justify-center
                                rounded-full
                                border border-border
                                text-foreground
                                hover:border-accent
                                hover:text-accent
                                transition-all duration-300
                            "
                        >

                            <Sun
                                size={19}
                                strokeWidth={1.5}
                                className={`
                                    absolute transition-all duration-500

                                    ${isDark
                                        ? "rotate-0 scale-100 opacity-100"
                                        : "rotate-90 scale-0 opacity-0"
                                    }
                                `}
                            />

                            <Moon
                                size={19}
                                strokeWidth={1.5}
                                className={`
                                    absolute transition-all duration-500

                                    ${isDark
                                        ? "-rotate-90 scale-0 opacity-0"
                                        : "rotate-0 scale-100 opacity-100"
                                    }
                                `}
                            />

                        </button>

                        {/* Contact button */}

                        <a
                            href="#contact"
                            className="
                                hidden md:inline-flex
                                items-center justify-center gap-2
                                bg-burgundy text-white
                                hover:bg-oxblood
                                px-5 py-3 rounded-button
                                text-xs font-semibold
                                transition-all duration-300
                                group
                            "
                        >

                            Let's Talk

                            <ArrowUpRight
                                size={15}
                                className="
                                    transition-transform duration-300
                                    group-hover:translate-x-0.5
                                    group-hover:-translate-y-0.5
                                "
                            />

                        </a>

                        {/* Mobile menu button */}

                        <button
                            type="button"
                            onClick={() => setIsOpen(previous => !previous)}
                            aria-label={
                                isOpen ? "Close menu" : "Open menu"
                            }
                            aria-expanded={isOpen}
                            aria-controls="mobile-navigation"
                            className="
                                lg:hidden size-11
                                flex items-center justify-center
                                rounded-full border border-border
                                hover:border-accent hover:text-accent
                                transition-all duration-300
                            "
                        >

                            {isOpen
                                ? <X size={22} strokeWidth={1.5} />
                                : <Menu size={22} strokeWidth={1.5} />
                            }

                        </button>

                    </div>

                </div>

                {/* ================= MOBILE MENU ================= */}

                {isOpen && (

                    <div
                        id="mobile-navigation"
                        className="
                            lg:hidden
                            border-t border-border
                            bg-card rounded-b-2xl
                            px-6 py-8
                            max-h-[calc(100dvh-100px)]
                            overflow-y-auto
                            motion-safe:animate-fade-in
                        "
                    >

                        <span className="
                            font-code text-xs uppercase
                            tracking-luxury text-muted-foreground
                        ">
                            Navigation
                        </span>

                        <div className="flex flex-col mt-6">

                            {links.map((link, index) => (

                                <a
                                    key={link.name}
                                    href={link.href}
                                    onClick={() => setIsOpen(false)}
                                    aria-current={
                                        activeSection === link.href.slice(1)
                                            ? "location"
                                            : undefined
                                    }
                                    className={`
                                        flex items-center justify-between
                                        border-b border-border
                                        py-5 group

                                        ${activeSection === link.href.slice(1)
                                            ? "text-accent"
                                            : "text-foreground"
                                        }
                                    `}
                                >

                                    <div className="
                                        flex items-center gap-4
                                    ">

                                        <span className="
                                            font-code text-xs text-accent
                                        ">
                                            0{index + 1}.
                                        </span>

                                        <span className="
                                            font-heading text-4xl
                                            transition-colors duration-300
                                            group-hover:text-accent
                                        ">
                                            {link.name}
                                        </span>

                                    </div>

                                    <ArrowUpRight
                                        size={20}
                                        strokeWidth={1.5}
                                        className="
                                            text-muted-foreground
                                            group-hover:text-accent
                                            transition-colors duration-300
                                        "
                                    />

                                </a>

                            ))}

                        </div>

                        <div className="
                            mt-8 flex items-center gap-3
                        ">

                            <span className="
                                size-2 rounded-full bg-success
                                motion-safe:animate-pulse
                            " />

                            <span className="
                                text-xs text-muted-foreground
                                font-code
                            ">
                                Available for opportunities
                            </span>

                        </div>

                    </div>

                )}

            </nav>

        </header>

    );
}