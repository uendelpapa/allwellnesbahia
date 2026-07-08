import type { ReactNode } from "react";
import { Button } from "./button";
import { IconArrowUpRight } from "@tabler/icons-react";

interface ButtonProps {
    children: ReactNode;
}

export function ButtonPrimary({ children }: ButtonProps) {
    return (
        <Button>
            <IconArrowUpRight
                strokeWidth={1.5}
                className="size-8 p-1 bg-white rounded-full text-primary animate-travel-left group-hover/button:animate-travel-right"
            />
            <span className="transition-transform duration-[550ms] ease-spring-out group-hover/button:-translate-x-[30px]">
                {children}
            </span>
        </Button>
    )
}