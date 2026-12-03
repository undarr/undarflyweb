import { useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { ChevronDown, Menu, X } from 'lucide-react'
import { navItems } from '../data/nav'

/*
 * Replaces Oxygen's jQuery nav (hamburger toggle + hover dropdown).
 *  - >= 1121px: horizontal menu, "Projects" dropdown opens on hover / keyboard focus (pure CSS).
 *  - <= 1120px: hamburger; open state is a full-screen lime overlay with the links centred.
 */

// Top-level link. Hover: 3px top border + padding-top 24 -> 21 so the height never jumps.
const topLink = [
  'flex items-center justify-center px-5 py-2 text-center text-sm leading-[1.6] font-bold tracking-[2px] text-black',
  'border-transparent group-hover/item:text-link group-focus-within/item:text-link',
  'nav:justify-start nav:py-6 nav:text-left',
  'nav:group-hover/item:border-t-[3px] nav:group-hover/item:border-current nav:group-hover/item:pt-[21px]',
  'nav:group-focus-within/item:border-t-[3px] nav:group-focus-within/item:border-current nav:group-focus-within/item:pt-[21px]',
].join(' ')

const subLink =
  'flex items-center px-5 py-6 text-sm leading-[1.6] font-bold tracking-[2px] text-black group-hover/item:text-link group-focus-within/item:text-link hover:bg-menu-hover'

export default function NavMenu() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  // Close after navigating.
  useEffect(() => {
    setOpen(false)
  }, [pathname])

  // Close on Escape, and if the viewport grows past the hamburger breakpoint.
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1121px)')
    const onChange = (e) => e.matches && setOpen(false)
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    mq.addEventListener('change', onChange)
    window.addEventListener('keydown', onKey)
    return () => {
      mq.removeEventListener('change', onChange)
      window.removeEventListener('keydown', onKey)
    }
  }, [])

  // Lock page scroll while the overlay is open.
  useEffect(() => {
    document.documentElement.classList.toggle('overflow-hidden', open)
    return () => document.documentElement.classList.remove('overflow-hidden')
  }, [open])

  return (
    <nav
      aria-label="Primary"
      className={
        open
          ? 'max-nav:fixed max-nav:inset-0 max-nav:z-[2147483642] max-nav:flex max-nav:flex-col max-nav:items-center max-nav:justify-center max-nav:overflow-auto max-nav:bg-brand'
          : 'mb-3 p-3 sm:mb-0 sm:p-0'
      }
    >
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open}
        aria-controls="primary-menu"
        className={`cursor-pointer text-black nav:hidden ${open ? 'absolute top-5 right-5 z-[1]' : ''}`}
      >
        {open ? <X size={24} strokeWidth={3} /> : <Menu size={24} strokeWidth={3} />}
      </button>

      <div className={open ? 'max-h-full w-full overflow-auto py-8 nav:contents' : 'contents'}>
        <ul
          id="primary-menu"
          className={`${open ? 'flex w-full flex-col' : 'hidden'} nav:flex nav:w-auto nav:flex-row`}
        >
          {navItems.map((item) => (
            <li key={item.to} className="group/item relative flex flex-col">
              <NavLink to={item.to} end={item.to === '/'} className={topLink}>
                {item.label}
                {item.children && (
                  <ChevronDown aria-hidden="true" strokeWidth={3} className="ml-2 size-3 max-nav:hidden" />
                )}
              </NavLink>

              {/* Same as Oxygen: the mobile overlay lists top-level items only. Remove `max-nav:hidden` to show them. */}
              {item.children && (
                <ul className="invisible absolute top-full left-0 z-[2147483641] flex flex-col bg-brand whitespace-nowrap opacity-0 group-hover/item:visible group-hover/item:opacity-100 group-focus-within/item:visible group-focus-within/item:opacity-100 max-nav:hidden">
                  {item.children.map((child) => (
                    <li key={child.to} className="flex flex-col">
                      <NavLink to={child.to} className={subLink}>
                        {child.label}
                      </NavLink>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}
