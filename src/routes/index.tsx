import { Experience } from '#/components/experience'
import { Header } from '#/components/header'
import { Hero } from '#/components/hero'
import { Pillars } from '#/components/pillars'
import { createFileRoute } from '@tanstack/react-router'
import EventImage from '#/assets/event-img.jpg'
import { Schedule } from '#/components/schedule'
import { TheLocation } from '#/components/the-location'
import { Faq } from '#/components/faq'
import { MapLocale } from '#/components/map-locale'
import { Footer } from '#/components/footer'

export const Route = createFileRoute('/')({ component: Home })

function Home() {
  return (
    <div className="flex flex-col w-screen justify-center items-center p-0 m-0">
      <Header />
      <Hero />
      <Pillars />
      <Experience />
      <section className='relative w-screen h-screen bg-[#F8F6F2] overflow-hidden'>
        <img
          src={EventImage}
          alt=""
          className='absolute inset-0 w-screen h-screen object-cover z-0 pointer-events-none select-none'
          draggable="false"
        />

        {/* Light shade at the top for contrast */}
        <div className="absolute inset-x-0 top-0 h-48 bg-linear-to-b from-[#E8E1D8] to-transparent pointer-events-none z-10" />

        {/* Light shade at the bottom for contrast */}
        <div className="absolute inset-x-0 bottom-0 h-48 bg-linear-to-t from-[#E8E1D8] to-transparent pointer-events-none z-10" />
      </section>
      <Schedule />
      <TheLocation />
      <Faq />
      <MapLocale />
      <Footer />
    </div>
  )
}
