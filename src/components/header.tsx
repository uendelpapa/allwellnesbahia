import { IconMenuDeep, IconX } from '@tabler/icons-react'
import { ButtonPrimary } from './ui/button-primary'
import {
  Drawer, DrawerContent, DrawerTrigger
} from "@/components/ui/drawer"
import { useState, useEffect, useRef } from "react"
import gsap from "gsap"

export function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const headerRef = useRef<HTMLElement>(null)
  const logoRef = useRef<HTMLDivElement>(null)
  const navRef = useRef<HTMLUListElement>(null)
  const ctaRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animação do logo
      gsap.from(logoRef.current, {
        y: -20,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out"
      })

      // Animação dos links do nav em cascata
      if (navRef.current) {
        gsap.from(navRef.current.children, {
          y: -20,
          opacity: 0,
          duration: 0.8,
          stagger: 0.08,
          ease: "power3.out"
        })
      }

      // Animação do botão do header
      gsap.from(ctaRef.current, {
        y: -20,
        opacity: 0,
        duration: 0.8,
        delay: 0.4,
        ease: "power3.out"
      })
    }, headerRef)

    return () => ctx.revert()
  }, [])

  return (
    <header ref={headerRef} className="flex justify-between items-center max-w-350 w-full px-6 py-4 md:px-4 md:py-6">
      <div ref={logoRef} className="w-17 h-12">
        <img
          className="w-full h-full object-center"
          src="/logo.png"
          alt="All Wellnes Bahia"
        />
      </div>

      <div className="items-center gap-10 hidden md:flex">
        <ul ref={navRef} className="flex items-center tracking-tight leading-none gap-10">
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

        <div ref={ctaRef}>
          <ButtonPrimary>
            Garanta sua vaga
          </ButtonPrimary>
        </div>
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
                <a className="text-lg text-foreground" href="#sobre" onClick={() => setIsOpen(false)}>
                  Sobre
                </a>
              </li>
              <li>
                <a className="text-lg text-foreground" href="#pilares" onClick={() => setIsOpen(false)}>
                  Pilares
                </a>
              </li>
              <li>
                <a className="text-lg text-foreground" href="#programacao" onClick={() => setIsOpen(false)}>
                  Programação
                </a>
              </li>
              <li>
                <a className="text-lg text-foreground" href="#local" onClick={() => setIsOpen(false)}>
                  O local
                </a>
              </li>
              <li>
                <a className="text-lg text-foreground" href="#faq" onClick={() => setIsOpen(false)}>
                  Faq
                </a>
              </li>
            </ul>

            <ButtonPrimary>
              Garanta sua vaga
            </ButtonPrimary>
          </div>
        </DrawerContent>
      </Drawer>
    </header>
  )
}
