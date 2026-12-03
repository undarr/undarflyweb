import PageIcon from '../components/ui/PageIcon'
import LinkRow from '../components/ui/LinkRow'
import { ALIGN, MB } from '../lib/ui'
import { guide, intro, screenshots } from '../data/decryptinatorGuide'

const DASHED = 'border-t-[3px] border-dashed border-divider'

export default function Decryptinator() {
  return (
    <>
      <section className="text-center">
        <div className="mx-auto flex max-w-[1120px] flex-col items-center px-5 pt-[67px]">
          <PageIcon />
          <h1 className="mb-[3px] max-md:mx-5">Decryptinator (currently v1.0) - A strategic typing game</h1>
          <p className="max-md:mx-5">{intro}</p>
          {/* Original iframe is 1200px wide (wider than the 1080px container); keep that on big screens. */}
          <iframe
            src="https://decryptinator.netlify.app/"
            title="Decryptinator"
            loading="lazy"
            className="mb-2 h-[600px] w-[min(1200px,calc(100vw-2.5rem))] border-2 border-neutral-300"
          />
          <LinkRow
            links={[
              { label: 'Go to GitHub', href: 'https://github.com/undarr/decryptinator' },
              { label: 'Go to gamesite', href: 'https://decryptinator.netlify.app/' },
            ]}
          />
        </div>
      </section>

      <section className={`${DASHED} text-center`}>
        <div className="mx-auto flex max-w-[1120px] flex-col items-center px-5 pt-10 pb-7">
          <h1 className="mb-[3px] max-md:mx-5">Gameplay screenshots:</h1>
          <div className="flex w-full flex-col lg:flex-row">
            {screenshots.map(({ caption, src }) => (
              <figure key={src} className="flex w-full flex-col items-center px-5 pb-5 text-left lg:w-1/2">
                <figcaption className="mb-3 text-center max-md:mx-5">{caption}</figcaption>
                <img src={src} alt={caption} loading="lazy" className="w-full" />
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className={`${DASHED} text-left`}>
        <div className="mx-auto flex max-w-[1120px] flex-col items-center px-5 pt-10 pb-[75px]">
          <h1 className="mb-3 max-md:mx-5">How to play: (in progress)</h1>
          {guide.map((item, i) =>
            item.type === 'image' ? (
              <img
                key={i}
                src={item.src}
                alt=""
                loading="lazy"
                className={`max-w-full ${item.bordered ? 'mb-3 border-[3px] border-current' : ''}`}
              />
            ) : (
              <p key={i} className={`${MB[item.mb]} ${ALIGN[item.align]} max-md:mx-5`}>
                {item.content}
              </p>
            ),
          )}
        </div>
      </section>
    </>
  )
}
