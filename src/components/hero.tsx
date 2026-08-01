import { useEffect, useRef } from "react";
import gsap from "gsap";
import { BandHero } from "./band-hero";
import videoHero from "#/assets/video-hero.webm";

export function Hero() {
    const heroRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Animação de carregamento da página (sem necessidade de ScrollTrigger)
            gsap.from(heroRef.current, {
                opacity: 0,
                scale: 0.98,
                duration: 1.2,
                ease: "power3.out"
            });
        }, heroRef);

        return () => ctx.revert();
    }, []);

    return (
        <section id="inicio" ref={heroRef} className="relative flex flex-col justify-center items-center w-[calc(100vw-1.5rem)] h-[calc(80vh-100px)] md:h-[calc(100vh-100px)] bg-zinc-200 rounded-t-2xl p-10 overflow-hidden">
            <video
                src={videoHero}
                autoPlay
                loop
                muted
                playsInline
                className="absolute inset-0 w-full h-full object-cover"
            />
            {/* A subtle overlay to make it look premium */}
            <div className="absolute inset-0 bg-black/10 pointer-events-none" />

            {/* Light shade at the bottom for contrast */}
            <div className="absolute inset-x-0 bottom-0 h-48 bg-linear-to-t from-[#F8F6F2] to-transparent pointer-events-none" />

            <BandHero />
        </section>
    )
}
