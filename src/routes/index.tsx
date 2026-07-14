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
import { AudioPlayer } from '#/components/audio-player'

export const Route = createFileRoute('/')({ component: Home })

function Home() {
  return (
    <div className="flex flex-col w-screen justify-center items-center p-0 m-0">
      <Header />
      <Hero />


      <Pillars />
      <Experience />
      <div className="relative w-full bg-[#E8E1D8]">
        <div className="sticky top-0 z-0 w-full h-[540px] md:h-screen overflow-hidden">
          <img
            src={EventImage}
            alt=""
            className='absolute inset-0 w-full h-full object-cover pointer-events-none select-none'
            draggable="false"
          />

          <div className="absolute inset-x-0 top-0 h-48 bg-linear-to-b from-[#E8E1D8] to-transparent pointer-events-none z-10" />
          <div className="absolute inset-x-0 bottom-0 h-48 bg-linear-to-t from-[#E8E1D8] to-transparent pointer-events-none z-10" />
        </div>

        <div className="relative z-10">
          <Schedule />
        </div>
      </div>

      <div className="relative z-20">
        <TheLocation />
      </div>

      <div className="relative w-full">
        <div className="sticky md:top-[calc(100vh-100%)] z-0">
          <Faq />
        </div>

        <div className="relative z-10">
          <MapLocale />
        </div>
      </div>

      <div className="relative w-full z-20">
        <Footer />
      </div>

      <AudioPlayer />
    </div>
  )
}
