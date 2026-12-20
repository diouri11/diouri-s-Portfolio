import { useEffect, useRef } from "react";
import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import * as THREE from "three";

// Replace these example values before publishing your portfolio.
const CONTACT = {
    email: "Adam.diouri011@gmail.com",
    linkedin: "",
    github: "",
    location: "Morocco",
};

function ContactSculpture() {
    const stage = useRef(null);
    const fallback = useRef(null);

    useEffect(() => {
        const host = stage.current;
        const fallbackElement = fallback.current;
        let renderer;

        try {
            renderer = new THREE.WebGLRenderer({
                alpha: true,
                antialias: true,
            });
        } catch {
            // The static design remains visible when WebGL is unavailable.
            return;
        }

        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
        renderer.setClearColor(0x000000, 0);
        renderer.outputColorSpace = THREE.SRGBColorSpace;
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.15;
        renderer.domElement.style.cssText = "display:block;width:100%;height:100%;";
        renderer.domElement.setAttribute("aria-hidden", "true");
        host.appendChild(renderer.domElement);
        fallbackElement.style.display = "none";

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
        camera.position.set(0, 0, 5.7);

        // Warm key light and deep-red rim lighting.
        scene.add(new THREE.HemisphereLight(0xf7e7d7, 0x36252a, 2));
        const key = new THREE.DirectionalLight(0xffe6ce, 3.5);
        key.position.set(-3, 4, 5);
        scene.add(key);
        const red = new THREE.DirectionalLight(0xef6579, 4.5);
        red.position.set(4, -1, 2);
        scene.add(red);
        const rim = new THREE.DirectionalLight(0xffffff, 2.7);
        rim.position.set(0, 2, -4);
        scene.add(rim);

        const sculpture = new THREE.Group();
        sculpture.rotation.set(0.15, -0.35, 0);
        scene.add(sculpture);

        // Sculptural knot in burgundy: a visual metaphor for connection.
        const knotGeometry = new THREE.TorusKnotGeometry(0.81, 0.23, 160, 32, 2, 3);
        const knotMaterial = new THREE.MeshPhysicalMaterial({
            color: 0x722f37,
            metalness: 0.48,
            roughness: 0.22,
            clearcoat: 1,
            clearcoatRoughness: 0.18,
        });
        const knot = new THREE.Mesh(knotGeometry, knotMaterial);
        sculpture.add(knot);

        const orbitMaterial = new THREE.MeshStandardMaterial({
            color: 0xb49a70,
            metalness: 0.4,
            roughness: 0.3,
            emissive: 0x60472c,
            emissiveIntensity: 0.22,
        });

        const orbitGeometry = new THREE.TorusGeometry(1.65, 0.025, 12, 128);
        const orbit1 = new THREE.Mesh(orbitGeometry, orbitMaterial);
        orbit1.rotation.set(0.9, 0.3, 0);
        sculpture.add(orbit1);

        const orbit2 = new THREE.Mesh(orbitGeometry, orbitMaterial);
        orbit2.rotation.set(-0.8, 0.75, 0.6);
        sculpture.add(orbit2);

        const markerGeometry = new THREE.SphereGeometry(0.065, 24, 24);
        const markerMaterial = new THREE.MeshStandardMaterial({
            color: 0xf3e4ce,
            emissive: 0xb49a70,
            emissiveIntensity: 0.55,
            roughness: 0.25,
        });
        const marker = new THREE.Mesh(markerGeometry, markerMaterial);
        marker.position.set(1.65, 0, 0);
        orbit1.add(marker);

        const pointer = { x: 0, y: 0 };
        const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
        let frame = 0;
        let visible = true;
        let lastTime = 0;

        function resize() {
            const { width, height } = host.getBoundingClientRect();
            if (!width || !height) return;
            camera.aspect = width / height;
            camera.position.z = Math.max(6.1, 6.1 / camera.aspect);
            camera.updateProjectionMatrix();
            renderer.setSize(width, height, false);
            renderer.render(scene, camera);
        }

        function move(event) {
            const rect = host.getBoundingClientRect();
            pointer.x = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
            pointer.y = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
        }

        function resetPointer() {
            pointer.x = 0;
            pointer.y = 0;
        }

        function animate(time) {
            frame = 0;
            if (!visible || motion.matches) return;

            const delta = lastTime ? Math.min((time - lastTime) / 1000, 0.05) : 0;
            lastTime = time;

            knot.rotation.y += delta * 0.38;
            knot.rotation.x += delta * 0.16;
            orbit1.rotation.z += delta * 0.15;
            orbit2.rotation.z -= delta * 0.12;

            sculpture.rotation.x = THREE.MathUtils.lerp(sculpture.rotation.x, 0.15 + pointer.y * 0.23, 0.05);
            sculpture.rotation.y = THREE.MathUtils.lerp(sculpture.rotation.y, -0.35 + pointer.x * 0.32, 0.05);

            renderer.render(scene, camera);
            frame = requestAnimationFrame(animate);
        }

        function syncAnimation() {
            if (frame) cancelAnimationFrame(frame);
            frame = 0;
            lastTime = 0;
            if (visible && !motion.matches) frame = requestAnimationFrame(animate);
            else renderer.render(scene, camera);
        }

        // Pause rendering when the contact section scrolls out of view.
        const intersection = new IntersectionObserver(([entry]) => {
            visible = entry.isIntersecting;
            syncAnimation();
        });
        const observer = new ResizeObserver(resize);
        observer.observe(host);
        intersection.observe(host);
        host.addEventListener("pointermove", move);
        host.addEventListener("pointerleave", resetPointer);
        motion.addEventListener("change", syncAnimation);

        resize();
        syncAnimation();

        return () => {
            cancelAnimationFrame(frame);
            observer.disconnect();
            intersection.disconnect();
            host.removeEventListener("pointermove", move);
            host.removeEventListener("pointerleave", resetPointer);
            motion.removeEventListener("change", syncAnimation);
            knotGeometry.dispose();
            knotMaterial.dispose();
            orbitGeometry.dispose();
            orbitMaterial.dispose();
            markerGeometry.dispose();
            markerMaterial.dispose();
            renderer.dispose();
            renderer.domElement.remove();
            fallbackElement.style.display = "";
        };
    }, []);

    return (
        <div
            aria-hidden="true"
            className="relative isolate min-h-[340px] overflow-hidden bg-[#171517] lg:min-h-[560px]"
            style={{
                backgroundImage: "radial-gradient(ellipse at 52% 48%, #722f3755, transparent 65%), linear-gradient(#ffffff08 1px, transparent 1px), linear-gradient(90deg, #ffffff08 1px, transparent 1px)",
                backgroundSize: "auto, 38px 38px, 38px 38px",
            }}
        >
            {/* Static fallback if the device cannot render WebGL. */}
            <div ref={fallback} className="absolute inset-0 grid place-items-center pointer-events-none">
                <div className="relative size-48 sm:size-64">
                    <div className="absolute inset-0 rounded-full border-16 border-[#722f37] shadow-[0_0_60px_#722f3770]" />
                    <div className="absolute inset-8 rotate-45 rounded-full border-2 border-[#b49a70]" />
                    <div className="absolute inset-4 -rotate-45 rounded-[42%] border border-[#d0808b]" />
                </div>
            </div>
            <div ref={stage} className="absolute inset-0" />
        </div>
    );
}

export default function Contacts() {
    const { email, linkedin, github, location } = CONTACT;
    const hasEmail = Boolean(email && !email.endsWith("@example.com"));
    const socialLinks = [
        { label: "LinkedIn", href: linkedin },
        { label: "GitHub", href: github },
    ].filter(link => link.href);

    return (
        <section
            id="contact"
            aria-labelledby="contact-title"
            className="mx-auto w-full max-w-content px-4 py-section sm:px-8 lg:px-12"
        >
            <div className="grid overflow-hidden rounded-card border border-border bg-card shadow-card lg:grid-cols-[1fr_1fr]">
                {/* Left — contact information */}
                <div className="flex min-w-0 flex-col justify-center p-7 text-card-foreground sm:p-12 xl:p-16">
                    <p className="font-code text-xs uppercase tracking-luxury text-accent">Contact</p>
                    <h2 id="contact-title" className="mt-6 font-heading text-section font-medium leading-[0.95] tracking-editorial">
                        Let's build<br />
                        <span className="text-accent">something meaningful.</span>
                    </h2>
                    <p className="mt-6 max-w-md text-base leading-relaxed text-muted-foreground sm:text-lg">
                        Interested in collaborating on software, cybersecurity or a new opportunity? I'd love to hear from you.
                    </p>

                    <div className="mt-8 space-y-5 border-t border-border pt-7">
                        <div className="flex items-center gap-4">
                            <div className="grid size-11 shrink-0 place-items-center rounded-button border border-border text-accent">
                                <Mail size={20} strokeWidth={1.5} aria-hidden="true" />
                            </div>
                            <div className="min-w-0">
                                <p className="text-xs text-muted-foreground">Email</p>
                                {hasEmail ? (
                                    <a href={"mailto:" + email} className="break-all font-medium hover:text-accent">{email}</a>
                                ) : (
                                    <p className="break-all font-medium">{email || "Add your email"}</p>
                                )}
                            </div>
                        </div>
                        <div className="flex items-center gap-4">
                            <div className="grid size-11 shrink-0 place-items-center rounded-button border border-border text-accent">
                                <MapPin size={20} strokeWidth={1.5} aria-hidden="true" />
                            </div>
                            <div>
                                <p className="text-xs text-muted-foreground">Location</p>
                                <p className="font-medium">{location}</p>
                            </div>
                        </div>
                    </div>

                    {(hasEmail || socialLinks.length > 0) && (
                        <div className="mt-8 flex flex-wrap items-center gap-3">
                            {hasEmail && (
                                <a href={"mailto:" + email + "?subject=Portfolio%20inquiry"} className="btn-burgundy">
                                    Send a message <ArrowUpRight size={17} aria-hidden="true" />
                                </a>
                            )}
                            {socialLinks.map(link => (
                                <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer" className="btn-outline">
                                    {link.label} <ArrowUpRight size={16} aria-hidden="true" />
                                </a>
                            ))}
                        </div>
                    )}
                </div>

                {/* Right — interactive Three.js sculpture */}
                <ContactSculpture />
            </div>
        </section>
    );
}
