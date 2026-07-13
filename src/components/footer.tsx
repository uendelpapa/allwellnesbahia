import { IconBrandInstagram, IconBrandThreads, IconBrandYoutube } from "@tabler/icons-react";
import vectorSymbols from "#/assets/vector-symbols-b.png"

interface SocialMedias {
    name: string;
    url: string;
    icon: React.ReactNode;
}

const SocialMedias: SocialMedias[] = [
    {
        name: "Instagram",
        url: "#",
        icon: <IconBrandInstagram strokeWidth={1.8} className="size-[22px] text-white" />
    },
    {
        name: "Threads",
        url: "#",
        icon: <IconBrandThreads strokeWidth={1.8} className="size-[22px] text-white" />
    },
    {
        name: "Youtube",
        url: "#",
        icon: <IconBrandYoutube strokeWidth={1.8} className="size-[22px] text-white" />
    },
]

export function Footer() {
    return (
        <section className="relative flex w-full h-[667px] flex-col items-center bg-[#8C9B8F] py-[40px] overflow-hidden">
            <div className="flex flex-col w-full max-w-[1088px] gap-14">
                <div className="flex w-full justify-between">
                    <div className="flex flex-col w-full max-w-[418px] gap-4">
                        <img
                            className="w-[114px] h-[80px]"
                            src="/logo-white.png"
                            alt="Logo do evento All Wellnes Bahia"
                            draggable={false}
                            loading="lazy"
                            decoding="async"
                        />
                        <p className="text-white leading-[24px] tracking-normal">
                            Uma experiência que conecta saúde, bem-estar,
                            música, esporte e lifestyle premium em um único lugar.
                        </p>
                    </div>

                    <ul className="flex items-center gap-3">
                        {SocialMedias.map((socialMedia, index) => (
                            <li key={index}>
                                <a href={socialMedia.url}>
                                    {socialMedia.icon}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>

                <hr className="flex border-secondary/5" />

                <div className="flex justify-between items-center text-white">
                    <span className="leading-[24px] tracking-normal"><strong className="font-medium">© 2026 All Wellnes Bahia</strong> · Todos os direitos reservados</span>
                    <span className="leading-[24px] tracking-normal">contato@allwellnes.com.br</span>
                </div>

            </div>
            {/* Decorative background vectors on both sides */}
            <img
                src={vectorSymbols}
                alt=""
                className="absolute -bottom-24 w-full h-full max-h-[390px] object-contain pointer-events-none select-none z-0 scale-x-[-1]"
            />
        </section>
    )
}
