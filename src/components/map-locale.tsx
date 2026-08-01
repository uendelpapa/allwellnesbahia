import { ButtonPrimary } from "./ui/button-primary";
import { Suggestion } from "iconoir-react";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const MAP_EMBED_URL =
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d5191.540295228931!2d-38.29180006746814!3d-12.890949093254067!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x7163dd94789e6d1%3A0x8834db4961f8a3ee!2sPraia%20de%20Villas%20do%20Atl%C3%A2ntico!5e0!3m2!1spt-BR!2sbr!4v1783962335956!5m2!1spt-BR!2sbr"

export function MapLocale() {
    const sectionRef = useRef<HTMLDivElement>(null);
    const cardRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(cardRef.current, {
                x: -60,
                opacity: 0,
                duration: 1.2,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 65%",
                    toggleActions: "play none none reverse"
                }
            })
        }, sectionRef)

        return () => ctx.revert()
    }, [])

    return (
        <section ref={sectionRef} className="relative flex w-full flex-col items-center justify-center bg-[#F8F6F2] py-[300px] overflow-hidden px-3 md:px-0 gap-[48px]">
            {/* Map background */}
            <div className="absolute inset-0 z-0">
                <iframe
                    src={MAP_EMBED_URL}
                    className="w-full h-full border-0"
                    style={{
                        filter: "grayscale(10%) brightness(1.1) contrast(1) opacity(1)",
                    }}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Mapa do local do evento"
                    allowFullScreen={false}
                    tabIndex={-1}
                />
            </div>

            {/* Edge gradient overlays to blend map into background */}
            <div className="absolute inset-x-0 top-0 h-32 bg-linear-to-b from-[#F8F6F2] to-transparent z-[1] pointer-events-none" />
            <div className="absolute inset-x-0 bottom-0 h-32 bg-linear-to-t from-[#F8F6F2] to-transparent z-[1] pointer-events-none" />
            <div className="absolute inset-y-0 left-0 w-48 bg-linear-to-r from-[#F8F6F2] to-transparent z-[1] pointer-events-none" />
            <div className="absolute inset-y-0 right-0 w-48 bg-linear-to-l from-[#F8F6F2] to-transparent z-[1] pointer-events-none" />

            {/* Content card */}
            <div className="flex w-full max-w-[1088px] items-center z-10">
                <div ref={cardRef} className="flex flex-col w-full max-w-[352px] p-8 bg-white rounded-[20px] gap-6 shadow-lg shadow-black/5">
                    <div className="flex flex-col gap-4">
                        <div className="size-[48px] flex justify-center items-center bg-[#F1ECE6] rounded-full">
                            <Suggestion strokeWidth={1.5} className="size-6 text-primary" />
                        </div>
                        <h1 className="text-[29.5px] text-secondary leading-[32.8px] tracking-[-0.89px]">
                            Local do evento
                        </h1>
                    </div>

                    <div className="flex flex-col gap-0.5">
                        <span className="text-tertiary leading-[22.5px] tracking-normal">Local · Praia Vilas do Atlântico</span>
                        <span className="text-tertiary leading-[22.5px] tracking-normal">Horário · 06:00</span>
                    </div>

                    <div>
                        <ButtonPrimary>
                            Garante sua vaga
                        </ButtonPrimary>
                    </div>
                </div>
            </div>
        </section>
    )
}
