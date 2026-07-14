import React from "react"
import { IconBuildingCommunity, IconCalendarWeek, IconClockHour3, IconMapPin } from "@tabler/icons-react"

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
    return (
        <div className="absolute flex w-full items-center justify-between px-6 lg:px-[260px] py-4 bottom-0">
            {BandHeroList.map((item, index) => {
                const showSeparatorOnMobile = item.viewMobile && BandHeroList[index + 1]?.viewMobile;

                return (
                    <React.Fragment key={index}>
                        <BandHeroItem
                            icon={item.icon}
                            title={item.title}
                            description={item.description}
                            viewMobile={item.viewMobile}
                        />
                        {index < BandHeroList.length - 1 && (
                            <div className={`${showSeparatorOnMobile ? 'block' : 'hidden md:block'} h-8 w-px bg-black/16`}></div>
                        )}
                    </React.Fragment>
                )
            })}
        </div>
    )
}
