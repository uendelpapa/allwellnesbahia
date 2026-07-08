import { ButtonPrimary } from './ui/button-primary'

export function Header() {
  return (
    <header className="flex justify-between items-center max-w-350 w-full py-6">
      <div className="w-17 h-12">
        <img
          className="w-full h-full object-center"
          src="/logo.png"
          alt="All Wellnes Bahia"
        />
      </div>

      <div className="flex items-center gap-10">
        <ul className="flex items-center tracking-tight leading-none gap-10">
          <li>
            <a className="text-foreground" href="#sobre">
              Sobre
            </a>
          </li>
          <li>
            <a className="text-foreground" href="#sobre">
              Pilares
            </a>
          </li>
          <li>
            <a className="text-foreground" href="#sobre">
              Programação
            </a>
          </li>
          <li>
            <a className="text-foreground" href="#sobre">
              O local
            </a>
          </li>
          <li>
            <a className="text-foreground" href="#sobre">
              Faq
            </a>
          </li>
        </ul>
        <ButtonPrimary>
          Garante sua vaga
        </ButtonPrimary>
      </div>
    </header>
  )
}
