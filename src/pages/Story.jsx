import Timeline from '../components/Timeline'
import { eyebrow, secondaryHeading } from '../lib/ui'
import { timeline } from '../data/story'

export default function Story() {
  return (
    <section className="bg-mint text-center">
      <div className="mx-auto flex max-w-[1120px] flex-col items-center px-5 pt-[90px] pb-[120px] md:pt-[120px]">
        <h4 className={`${eyebrow} mb-2 text-steel`}>HISTORY IN DATES</h4>
        <h2 className={`${secondaryHeading} mb-3`}>STORIES OF MY LIFE</h2>
        <p className="mx-5 mb-[72px] font-display text-lg leading-[1.6] font-extralight text-ink antialiased sm:text-xl md:text-2xl">
          All my experiences and projects since 2015 from closest to furthest.
        </p>
        <Timeline entries={timeline} />
      </div>
    </section>
  )
}
