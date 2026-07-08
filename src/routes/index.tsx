import { Header } from '#/components/header'
import { Hero } from '#/components/hero'
import { Pillars } from '#/components/pillars'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({ component: Home })

function Home() {
  return (
    <div className="flex flex-col w-screen justify-center items-center p-0 m-0">
      <Header />
      <Hero />
      <Pillars />
    </div>
  )
}
