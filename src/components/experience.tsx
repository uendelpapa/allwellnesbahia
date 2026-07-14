import { IconLeaf, IconSunset2, IconUserHeart } from "@tabler/icons-react"
import { ButtonPrimary } from "./ui/button-primary"
import vectorSymbols from "#/assets/vector-symbols.png"
import { Donate, SeaAndSun } from 'iconoir-react';

interface CardExperienceProps {
    icon: React.ReactNode
    title: string
    description: string
}

const cardExperienceData: CardExperienceProps[] = [
    {
        icon: <IconLeaf strokeWidth={1.5} className="size-[48px] bg-[#F1ECE6] text-primary rounded-full p-3" />,
        title: "Presença",
        description: "Um convite para desacelerar, silenciar os excessos e redescobrir o valor de estar verdadeiramente presente."
    },
    {
        icon: <Donate strokeWidth={1.5} className="size-[48px] bg-[#F1ECE6] text-primary rounded-full p-3" />,
        title: "Equilíbrio",
        description: "Experiências que integram movimento, autocuidado e bem-estar para uma vida mais leve e consciente."
    },
    {
        icon: <IconUserHeart strokeWidth={1.5} className="size-[48px] bg-[#F1ECE6] text-primary rounded-full p-3" />,
        title: "Conexão",
        description: "Encontros, conversas e experiências que aproximam pessoas e criam conexões autênticas."
    },
    {
        icon: <SeaAndSun strokeWidth={1.5} className="size-[48px] bg-[#F1ECE6] text-primary rounded-full p-3" />,
        title: "Renovação",
        description: "Um ambiente inspirador para respirar fundo, restaurar as energias e voltar para a rotina com uma nova perspectiva."
    }
]

export function CardExperience({ icon, title, description }: CardExperienceProps) {
    return (
        <div className="flex flex-col w-full max-w-[532px] gap-[48px] bg-white rounded-[20px] p-[32px]">
            <div className="flex flex-col gap-4">
                {icon}
                <span className="font-heading text-secondary text-[29.5px] tracking-[-0.89px] leading-[32.8px]">
                    {title}
                </span>
            </div>
            <p className="text-tertiary leading-[28px]">
                {description}
            </p>
        </div>
    )
}

export function Experience() {
    return (
        <section id="pilares">
            <div className="relative overflow-hidden flex flex-col w-screen items-center justify-center bg-[#E8E1D8] py-[100px] md:py-[200px] gap-[72px]">
                {/* Light shade at the bottom for contrast */}
                <div className="absolute inset-x-0 top-0 h-48 bg-linear-to-b from-[#F8F6F2] to-[#E8E1D8] pointer-events-none" />

                {/* Light shade at the bottom for contrast */}
                <div className="absolute inset-x-0 bottom-0 h-48 bg-linear-to-t from-[#E8E1D8] to-transparent pointer-events-none" />

                {/* Decorative background vectors on both sides */}
                <img
                    src={vectorSymbols}
                    alt=""
                    className="absolute md:left-0 left-[-25%] top-1/2 -translate-y-1/2 h-full max-h-[1300px] object-contain pointer-events-none select-none"
                />
                <img
                    src={vectorSymbols}
                    alt=""
                    className="absolute md:right-0 right-[-25%] top-1/2 -translate-y-1/2 h-full max-h-[1300px] object-contain  pointer-events-none select-none scale-x-[-1]"
                />

                <div className="flex items-center justify-center px-6 md:px-0 gap-[88px] z-10">
                    <div className="flex flex-col justify-center items-center text-center gap-6">
                        <span className="text-[12px] text-secondary font-medium tracking-[1.8px] leading-[16px]">
                            A SUA EXPERIÊNCIA
                        </span>
                        <h1 className="text-[48px] md:text-[64px] text-secondary tracking-[-2.16px] leading-[56px] md:leading-[70px]">
                            O que você leva <br />
                            <span className="italic text-primary">
                                desta jornada
                            </span>
                        </h1>
                        <p className="text-tertiary leading-[24px]">
                            A estrutura certa para tirar você do piloto automático e restaurar seu corpo e mente.
                        </p>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 px-6 md:px-0 gap-6 z-10">
                    {cardExperienceData.map((item, index) => (
                        <CardExperience key={index} {...item} />
                    ))}
                </div>


                <div className="z-10">
                    <ButtonPrimary>
                        Garanta sua vaga
                    </ButtonPrimary>
                </div>
            </div>
        </section>
    )
}

