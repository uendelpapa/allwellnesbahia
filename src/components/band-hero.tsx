import { useEffect, useRef } from "react"
import { IconBuildingCommunity, IconCalendarWeek, IconClockHour3, IconMapPin } from "@tabler/icons-react"
import gsap from "gsap"

interface BandHeroItem {
    icon: React.ReactNode
    title: string
    description: string
    viewMobile?: boolean
}

const BandHeroList = [
    {
        icon: <IconCalendarWeek className="size-5" />,
        title: "Data",
        description: "29 Ago, 2026",
        viewMobile: true
    },
    {
        icon: <IconBuildingCommunity className="size-5" />,
        title: "Local",
        description: "Briza beach Club",
        viewMobile: true
    },
    {
        icon: <IconMapPin className="size-5" />,
        title: "Cidade",
        description: "Lauro de Freitas - BA",
        viewMobile: false
    },
    {
        icon: <IconClockHour3 className="size-5" />,
        title: "Duração",
        description: "1 dia completo",
        viewMobile: false
    },
]

function BandHeroItem({ icon, title, description, viewMobile }: BandHeroItem) {
    return (
        <div className={`flex flex-col py-2 gap-2 ${viewMobile ? 'block' : 'hidden md:block'}`}>
            <div className="flex text-tertiary items-center gap-1.5">
                {icon}
                <span className="font-medium leading-none uppercase text-xs">{title}</span>
            </div>
            <span className="text-secondary text-[15px] tracking-tighter leading-none">{description}</span>
        </div>
    )
}

export function BandHero() {
    const containerRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Animação de entrada na barra do Hero ao carregar a página (com stagger)
            if (containerRef.current) {
                gsap.from(containerRef.current.children, {
                    y: 30,
                    opacity: 0,
                    duration: 1,
                    stagger: 0.1,
                    delay: 0.3, // Pequeno delay após a página carregar
                    ease: "power3.out"
                })
            }
        }, containerRef)

        return () => ctx.revert()
    }, [])

    return (
        <div ref={containerRef} className="absolute flex w-full items-center justify-center md:justify-between px-6 lg:px-[260px] py-4 bottom-0 gap-6 md:gap-0">
            {BandHeroList.map((item, index) => {
                const showSeparatorOnMobile = item.viewMobile && BandHeroList[index + 1]?.viewMobile;

                return (
                    <div key={index} className={`items-center gap-6 lg:gap-16 ${item.viewMobile ? 'flex' : 'hidden md:flex'}`}>
                        <BandHeroItem
                            icon={item.icon}
                            title={item.title}
                            description={item.description}
                            viewMobile={item.viewMobile}
                        />
                        {index < BandHeroList.length - 1 && (
                            <div className={`${showSeparatorOnMobile ? 'block' : 'hidden md:block'} h-8 w-px bg-black/16`}></div>
                        )}
                    </div>
                )
            })}
        </div>
    )
}
