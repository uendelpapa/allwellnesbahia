import { IconMenuDeep, IconX } from '@tabler/icons-react'
import { ButtonPrimary } from './ui/button-primary'
import {
  Drawer, DrawerContent, DrawerTrigger
} from "@/components/ui/drawer"
import { useState } from "react"

export function Header() {
  const [isOpen, setIsOpen] = useState(false)

  const closeDrawer = () => {
    setIsOpen(false)
  }


  return (
    <header className="flex justify-between items-center max-w-350 w-full px-6 py-4 md:px-4 md:py-6">
      <div className="w-17 h-12">
        <img
          className="w-full h-full object-center"
          src="/logo.png"
          alt="All Wellnes Bahia"
        />
      </div>

      <div className="items-center gap-10 hidden md:flex">
        <ul className="flex items-center tracking-tight leading-none gap-10">
          <li>
            <a className="text-foreground" href="#sobre">
              Sobre
            </a>
          </li>
          <li>
            <a className="text-foreground" href="#pilares">
              Pilares
            </a>
          </li>
          <li>
            <a className="text-foreground" href="#programacao">
              Programação
            </a>
          </li>
          <li>
            <a className="text-foreground" href="#local">
              O local
            </a>
          </li>
          <li>
            <a className="text-foreground" href="#faq">
              Faq
            </a>
          </li>
        </ul>

        <ButtonPrimary>
          Garante sua vaga
        </ButtonPrimary>
      </div>

      <Drawer
        swipeDirection='right'
        open={isOpen}
        onOpenChange={setIsOpen}
      >
        <DrawerTrigger className='md:hidden'>
          {isOpen ? <IconX className='size-7' /> : <IconMenuDeep className='size-7' />}
        </DrawerTrigger>
        <DrawerContent className='flex justify-center items-center bg-white/50 backdrop-blur-lg'>
          <div className="items-center gap-10 flex flex-col">
            <ul className="flex flex-col items-center tracking-tight leading-none gap-8">
              <li>
                <a className="text-lg text-foreground" href="#sobre">
                  Sobre
                </a>
              </li>
              <li>
                <a className="text-lg text-foreground" href="#pilares">
                  Pilares
                </a>
              </li>
              <li>
                <a className="text-lg text-foreground" href="#programacao">
                  Programação
                </a>
              </li>
              <li>
                <a className="text-lg text-foreground" href="#local">
                  O local
                </a>
              </li>
              <li>
                <a className="text-lg text-foreground" href="#faq">
                  Faq
                </a>
              </li>
            </ul>

            <ButtonPrimary>
              Garante sua vaga
            </ButtonPrimary>
          </div>
        </DrawerContent>
      </Drawer>
    </header>
  )
}
