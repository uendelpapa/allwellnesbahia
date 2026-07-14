import { IconArrowDown, IconBrandLine } from "@tabler/icons-react";
import { Button } from "./ui/button";
import { useState, useRef, useCallback } from "react";

interface DropCardFaqProps {
    question: string;
    answer: string;
}

const faqData = [
    {
        question: "Preciso ter experiência em yoga ou práticas wellness?",
        answer: "Não. O evento foi pensado para receber desde iniciantes até pessoas que já possuem uma rotina de bem-estar."
    },
    {
        question: "Preciso ter experiência em yoga ou práticas wellness?",
        answer: "Não. O evento foi pensado para receber desde iniciantes até pessoas que já possuem uma rotina de bem-estar."
    },
    {
        question: "Preciso ter experiência em yoga ou práticas wellness?",
        answer: "Não. O evento foi pensado para receber desde iniciantes até pessoas que já possuem uma rotina de bem-estar."
    },
]

function DropCardFaq({ question, answer }: DropCardFaqProps) {
    const [isOpen, setIsOpen] = useState(false);
    const contentRef = useRef<HTMLDivElement>(null);

    const toggle = useCallback(() => setIsOpen(prev => !prev), []);

    const contentHeight = isOpen ? (contentRef.current?.scrollHeight ?? 0) : 0;

    return (
        <div className="relative flex w-full max-w-[1088px] flex-col px-8 py-6 bg-white rounded-[32px] overflow-hidden">
            <button
                type="button"
                onClick={toggle}
                className="flex w-full justify-between items-center gap-4 cursor-pointer text-left"
            >
                <h4 className="font-sans text-secondary font-medium leading-[28px] tracking-[-0.5px]">
                    {question}
                </h4>

                <Button
                    className="size-[48px] shrink-0 p-3 bg-primary text-white justify-center items-center rounded-full"
                >
                    <span>
                        <IconArrowDown
                            strokeWidth={1.5}
                            className={` size-6 transition-transform duration-700 ease-in-out`}
                            style={{ transform: isOpen ? 'rotate(0deg)' : 'rotate(-90deg)' }}
                        />
                    </span>
                </Button>
            </button>

            <div
                ref={contentRef}
                className={`${isOpen ? 'max-h-[500px] opacity-100' : 'max-h-[0px] opacity-0'} transition-all duration-700 ease-in-out overflow-hidden`}
            >
                <p className="font-sans text-tertiary text-base leading-[28px] tracking-normal pt-3">
                    {answer}
                </p>
            </div>
        </div>
    )
}


export function Faq() {
    return (
        <section id="faq" className="relative flex w-full flex-col items-center justify-center bg-[#F8F6F2] py-[112px] overflow-hidden px-6 md:px-0 gap-[48px]">
            <div className="flex flex-col justify-center items-center gap-3">
                <div className="flex flex-col justify-center items-center gap-2">
                    <div className="size-[56px] rounded-full bg-linear-to-b from-[#8C9B8F]/16 to-[#8C9B8F]/0 text-[#8C9B8F] flex items-center justify-center">
                        <IconBrandLine strokeWidth={2} className="size-6" />
                    </div>
                    <h1 className="text-[48px] text-secondary text-center leading-[60px] tracking-[-2.16px]">Tem perguntas?<br />
                        <span className="text-primary italic">Nós temos as respostas!</span>
                    </h1>
                </div>
                <p className="text-tertiary leading-[24px] text-center">Tudo o que você precisa saber antes de confirmar sua presença no All Wellness Bahia.</p>
            </div>

            <div className="flex flex-col w-full justify-center items-center gap-6">
                {faqData.map((faq, index) => (
                    <DropCardFaq key={index} question={faq.question} answer={faq.answer} />
                ))}
            </div>

            <div className="relative flex flex-col md:flex-row w-full max-w-[1088px] items-center justify-between px-8 py-6 gap-2 md:gap-0 bg-white rounded-[32px] overflow-hidden">
                <h4 className="font-sans text-center md:text-left text-secondary font-medium leading-[28px] tracking-[-0.5px]">
                    Pronto para iniciar sua jornada de transformação ?
                </h4>

                <Button
                    className="bg-primary text-white justify-center items-center h-[56px] px-17 md:px-[112px] py-4 rounded-full"
                >
                    <span className="font-medium leading-[24px] tracking-[-0.5px]">Garanta sua vaga</span>
                </Button>
            </div>
        </section>
    )
}
