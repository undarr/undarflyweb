import SocialIcons from './SocialIcons'
import { social } from '../data/site'
import { scrollToTop } from '../lib/scroll'

export default function Footer() {
  return (
    <footer className="border-t border-black/10 bg-brand">
      <div className="mx-auto flex max-w-[1120px] flex-col items-center justify-between px-5 pt-[15px] pb-[15px] md:pb-2 lg:flex-row lg:pt-2">
        {/* Back-to-top logo (the arrow) */}
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          className="flex cursor-pointer flex-col items-center justify-center py-2 transition-all duration-200 ease-[ease] hover:scale-105"
        >
          <img src="/images/uflowup.png" alt="" className="h-[50px] w-[160px] max-w-full object-scale-down" />
        </button>

        <div className="mt-2.5 flex w-full items-center justify-center md:mt-0 lg:w-auto lg:justify-end">
          <p className="font-script text-[40px] text-black">#DreamBig</p>
        </div>

        <div className="mt-3 flex flex-col items-center md:mt-0 lg:flex-row">
          <p className="mb-3 border-b-4 border-accent-soft px-3 pt-2 pb-3 text-center font-display text-xl leading-[1.2] font-medium tracking-[4px] text-black lg:mr-3 lg:mb-0 lg:border-r-4 lg:border-b-0 lg:border-accent lg:py-2 lg:pr-3 lg:pl-0 lg:text-right">
            FOLLOW
            <br />
            US
          </p>
          <div className="mr-[5px]">
            <SocialIcons links={social} />
          </div>
        </div>
      </div>
    </footer>
  )
}
