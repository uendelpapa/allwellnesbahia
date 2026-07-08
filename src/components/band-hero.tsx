import { IconBuildingCommunity, IconCalendarWeek, IconClockHour3, IconMapPin } from "@tabler/icons-react"

interface BandHeroItem {
    icon: React.ReactNode
    title: string
    description: string
}

const BandHeroList = [
    {
        icon: <IconCalendarWeek className="size-5" />,
        title: "Data",
        description: "29 Ago, 2026"
    },
    {
        icon: <IconBuildingCommunity className="size-5" />,
        title: "Local",
        description: "Briza beach Club"
    },
    {
        icon: <IconMapPin className="size-5" />,
        title: "Cidade",
        description: "Lauro de Freitas - BA"
    },
    {
        icon: <IconClockHour3 className="size-5" />,
        title: "Duração",
        description: "1 dia completo"
    },
]

function BandHeroItem({ icon, title, description }: BandHeroItem) {
    return (
        <div className="flex flex-col py-2 gap-2">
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
        <div className="absolute flex w-full items-center justify-between px-[260px] py-4 bottom-0">
            {BandHeroList.map((item, index) => (
                <>
                    <BandHeroItem
                        key={index}
                        icon={item.icon}
                        title={item.title}
                        description={item.description}
                    />
                    {index < BandHeroList.length - 1 && <div className="h-8 w-px bg-black/16"></div>}
                </>
            ))}
        </div>
    )
}
