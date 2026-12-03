import {
  Asterisk, Building2, CircleQuestionMark, Cloud, Cog, Copy, ExternalLink, Heart, House,
  Navigation, Paperclip, Pencil, Plane, RefreshCw, Settings, Shuffle, Music,
} from 'lucide-react'
import { eyebrow } from '../lib/ui'

const ICONS = {
  Asterisk, Building2, CircleQuestionMark, Cloud, Cog, Copy, ExternalLink, Heart, House,
  Navigation, Paperclip, Pencil, Plane, RefreshCw, Settings, Shuffle, Music,
}

/*
 * Desktop (>=992px): cards alternate left/right of a centre line, as in the original.
 * Below that Oxygen's layout collapses badly (icons pile up), so here it becomes a
 * single column: a left rail with the line on tablets, icon-over-card on phones.
 */
export default function Timeline({ entries }) {
  return (
    <ol className="w-full">
      {entries.map((entry, i) => {
        const Icon = ICONS[entry.icon]
        const isLast = i === entries.length - 1
        const cardColumn = i % 2 === 0 ? 'lg:col-start-1' : 'lg:col-start-3'

        return (
          <li
            key={entry.title}
            className="relative flex flex-col items-center md:grid md:grid-cols-[92px_1fr] lg:grid-cols-[45%_10%_45%]"
          >
            {/* Rail: icon (always) + vertical line (>=768px, except after the last entry) */}
            <div className="relative z-10 -mb-10 flex justify-center md:col-start-1 md:row-start-1 md:mb-0 md:items-start md:self-stretch lg:col-start-2">
              {!isLast && (
                <span aria-hidden="true" className="absolute inset-y-0 left-1/2 hidden w-0.5 -translate-x-1/2 bg-steel md:block" />
              )}
              <span className="relative flex size-16 items-center justify-center rounded-full bg-steel text-white md:size-[92px]">
                <Icon aria-hidden="true" strokeWidth={1.75} className="size-7 md:size-[42px]" />
              </span>
            </div>

            <div className={`w-full p-5 md:col-start-2 md:row-start-1 ${cardColumn}`}>
              <div className="bg-white px-10 pt-10 pb-10 text-left shadow-[0_20px_40px_rgba(0,0,0,0.1)] md:pt-[30px]">
                <h4 className={`${eyebrow} text-steel`}>{entry.title}</h4>
                <p className="mb-4 text-sm leading-[1.6] text-muted antialiased">{entry.dates}</p>
                <p className="text-lg leading-[1.6] text-charcoal antialiased">{entry.content}</p>
              </div>
            </div>
          </li>
        )
      })}
    </ol>
  )
}
