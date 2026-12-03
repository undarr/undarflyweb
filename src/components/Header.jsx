import { Link, useLocation } from 'react-router-dom'
import NavMenu from './NavMenu'
import { undarflow } from '../data/nav'
import { scrollToTop } from '../lib/scroll'

export default function Header() {
  const { pathname } = useLocation()

  return (
    // Oxygen's "sticky header, always active": fixed to the top, lime row, soft shadow.
    <header className="sticky top-0 z-[1000] bg-brand shadow-[0_10px_40px_rgba(0,0,0,0.1)]">
      <div className="mx-auto flex max-w-[1120px] items-stretch px-5 pb-3 sm:pb-0">
        <div className="flex items-center justify-start">
          <Link
            to="/"
            onClick={() => pathname === '/' && scrollToTop()}
            aria-label="Undarfly Universe home"
            className="flex flex-col items-center justify-center py-2 transition-all duration-200 ease-[ease] hover:scale-105"
          >
            <img
              src="/images/uflylogo.png"
              alt=""
              className="h-[50px] w-[100px] max-w-full object-scale-down sm:w-[160px]"
            />
          </Link>
        </div>

        <div className="flex grow items-center justify-center">
          <NavMenu />
        </div>

        <div className="flex items-center justify-end">
          <a
            href={undarflow.href}
            className="inline-block border-2 border-link bg-transparent px-8 py-[15px] text-center text-sm leading-[1.2] font-bold tracking-[2px] text-link transition-all duration-200 ease-[ease] hover:scale-105 hover:border-link-hover hover:text-link-hover"
          >
            {'>'} {undarflow.label}
          </a>
        </div>
      </div>
    </header>
  )
}
