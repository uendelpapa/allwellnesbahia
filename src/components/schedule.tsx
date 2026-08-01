import { IconBarbell, IconBattery4, IconBeach, IconKarate, IconPlant2, IconSunset2, IconWind, IconYoga } from "@tabler/icons-react"
import type { ReactNode } from "react"
import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import vectorSymbols from "#/assets/vector-symbols.png"

gsap.registerPlugin(ScrollTrigger)

interface ScheduleItem {
    time: string
    icon: ReactNode
    title: string
    duration: string
    status: ReactNode
    isPause: boolean
}

const scheduleData: ScheduleItem[] = [
    {
        time: '06:00',
        icon: <IconBeach className="size-[48px] text-secondary bg-[#E8DFD0] rounded-full p-3" />,
        title: 'Welcome & Check-In',
        duration: '1h',
        status: <span className="text-xs font-medium text-secondary bg-[#E8DFD0] px-3 py-1 rounded-full uppercase">Abertura</span>,
        isPause: false
    },
    {
        time: '06:10',
        icon: <IconYoga className="size-[48px] text-[#2A4226] bg-[#D4E4D1] rounded-full p-3" />,
        title: 'AULA DE YOGA',
        duration: '30 min',
        status: <span className="text-xs font-medium text-[#2A4226] bg-[#D4E4D1] px-3 py-1 rounded-full uppercase">Workshop</span>,
        isPause: false
    },
    {
        time: '06:40',
        icon: <IconYoga className="size-[48px] text-[#2A4226] bg-black/8 rounded-full p-3" />,
        title: 'Transição',
        duration: '8 min',
        status: <span className="text-xs font-medium text-secondary bg-black/8 px-3 py-1 rounded-full uppercase">Pausa</span>,
        isPause: true
    },
    {
        time: '06:48',
        icon: <IconBarbell className="size-[48px] text-[#3D2A5E] bg-[#E2D9F0] rounded-full p-3" />,
        title: 'Aula de Pilates',
        duration: '30 min',
        status: <span className="text-xs font-medium text-[#3D2A5E] bg-[#E2D9F0] px-3 py-1 rounded-full uppercase">Prática</span>,
        isPause: false
    },
    {
        time: '07:18',
        icon: <IconYoga className="size-[48px] text-[#2A4226] bg-black/8 rounded-full p-3" />,
        title: 'Transição',
        duration: '8 min',
        status: <span className="text-xs font-medium text-secondary bg-black/8 px-3 py-1 rounded-full uppercase">Pausa</span>,
        isPause: true
    },
    {
        time: '07:26',
        icon: <IconKarate className="size-[48px] text-[#3D2A5E] bg-[#E2D9F0] rounded-full p-3" />,
        title: 'AULA DE JIU-JITSU EXPERIENCE',
        duration: '30 min',
        status: <span className="text-xs font-medium text-[#3D2A5E] bg-[#E2D9F0] px-3 py-1 rounded-full uppercase">Prática</span>,
        isPause: false
    },
    {
        time: '07:56',
        icon: <IconWind className="size-[48px] text-secondary bg-[#FAE8DC] rounded-full p-3" />,
        title: 'MOMENTO LIVRE',
        duration: '20 min',
        status: <span className="text-xs font-medium text-secondary bg-[#FAE8DC] px-3 py-1 rounded-full uppercase">Descanso</span>,
        isPause: false
    },
    {
        time: '08:16',
        icon: <IconSunset2 className="size-[48px] text-[#3D2A5E] bg-[#E2D9F0] rounded-full p-3" />,
        title: 'SUNSET ALL EXPERIENCE',
        duration: '1h 44 min',
        status: <span className="text-xs font-medium text-[#3D2A5E] bg-[#E2D9F0] px-3 py-1 rounded-full uppercase">Prática</span>,
        isPause: false
    },
    {
        time: '12:00',
        icon: <IconBattery4 className="size-[48px] text-[#8C9B8F] bg-[#8C9B8F]/16 rounded-full p-3" />,
        title: 'FINALIZAÇÃO DO EVENTO',
        duration: '1h',
        status: <span className="text-xs font-medium text-tertiary bg-[#F8F6F2] px-3 py-1 rounded-full uppercase">encerramento</span>,
        isPause: false
    },
]

function ScheduleCard({ time, icon, title, duration, status, isPause }: ScheduleItem) {
    return (
        <div className="flex w-full justify-center items-center z-20">
            <span className="hidden md:block text-sm text-tertiary mr-4 w-full max-w-[35px]">{time}</span>
            <div className={`hidden md:block size-2.5 p-1 rounded-full  ${isPause ? 'bg-[#6A6A6A]' : 'bg-[#8C9B8F]'} z-11`} />
            <div className={`hidden md:block w-0.5 h-[108px] -ml-1.5 bg-[#2C1F14]/12 z-10`} />
            <div className={`flex flex-col md:flex-row w-full max-w-[1039px] md:items-center items-start md:justify-between ${isPause ? 'opacity-60' : 'opacity-100'} bg-white border border-black/12 ml-0 md:ml-8 px-6 py-5 gap-4 md:gap-0 rounded-[12px]`}>
                <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
                    {icon}
                    <div className="flex flex-col">
                        <span className="text-secondary font-medium uppercase">{title}</span>
                        <span className="text-tertiary text-[15px] tracking-normal">Duração - <strong className="font-semibold">{duration}</strong></span>
                    </div>
                </div>
                {status}
            </div>
        </div>
    )
}

export function Schedule() {
    const sectionRef = useRef<HTMLDivElement>(null)
    const headerRef = useRef<HTMLDivElement>(null)
    const listRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Animação do título e descrição da programação
            gsap.from(headerRef.current, {
                y: 40,
                opacity: 0,
                duration: 1.2,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 60%",
                    toggleActions: "play none none reverse"
                }
            })

            // Animação dos itens da programação em cascata (stagger)
            if (listRef.current) {
                gsap.from(listRef.current.children, {
                    y: 40,
                    opacity: 0,
                    duration: 0.8,
                    stagger: 0.12, // Anima cada item da programação sequencialmente
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: listRef.current,
                        start: "top 75%",
                        toggleActions: "play none none reverse"
                    }
                })
            }
        }, sectionRef)

        return () => ctx.revert()
    }, [])

    return (
        <section id="programacao" ref={sectionRef} className="relative flex flex-col w-full items-center justify-center bg-transparent">
            {/* Top gradient curtain for parallax fade effect */}
            <div className="w-full h-[300px] md:h-[500px] bg-linear-to-b from-transparent to-[#E8E1D8] pointer-events-none" />

            <div className="relative flex flex-col w-full items-center justify-center px-6 md:px-0 gap-[56px] bg-[#E8E1D8] pb-[100px] md:pb-[200px]">
                {/* Decorative background vectors on both sides */}
                <img
                    src={vectorSymbols}
                    alt=""
                    className="absolute left-0 top-1/2 -translate-y-1/2 h-full max-h-[1300px] object-contain pointer-events-none select-none"
                />
                <img
                    src={vectorSymbols}
                    alt=""
                    className="absolute right-0 top-1/2 -translate-y-1/2 h-full max-h-[1300px] object-contain pointer-events-none select-none scale-x-[-1]"
                />

                <div ref={headerRef} className="flex flex-col max-w-[583px] w-full justify-center items-center text-center gap-3 relative z-10">
                    <div className="flex flex-col justify-center items-center gap-4">
                        <IconPlant2 strokeWidth={1.5} className="size-[56px] p-4 text-[#8C9B8F] bg-linear-to-b from-[#8C9B8F]/16 to-[#8C9B8F]/0 rounded-full" />
                        <h1 className="w-full text-secondary text-[48px] md:text-[64px] leading-[56px] md:leading-[70px] tracking-[-2.16px]">
                            Uma jornada pensada <br />
                            para <span className="italic text-primary">transformar seu dia</span>
                        </h1>
                    </div>
                    <p className="text-tertiary leading-[28px]">
                        Escolha seu ritmo, mergulhe nas atividades e viva uma programação que integra corpo, mente e conexão.
                    </p>
                </div>

                <div ref={listRef} className="flex flex-col w-full items-center justify-center gap-4 md:gap-0">
                    {scheduleData.map((item, index) => (
                        <ScheduleCard key={index} {...item} />
                    ))}
                </div>
            </div>
        </section>
    )
}
