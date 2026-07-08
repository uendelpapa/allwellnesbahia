import { BandHero } from "./band-hero";
import videoHero from "#/assets/video-hero.webm";

export function Hero() {
    return (
        <section id="inicio" className="relative flex flex-col justify-center items-center w-[calc(100vw-1.5rem)] h-[calc(100vh-100px)] bg-zinc-200 rounded-t-2xl p-10 overflow-hidden">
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
            <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-white to-transparent pointer-events-none" />

            <div className="relative z-10"></div>
            <BandHero />
        </section>
    )
}
