import PageIcon from '../components/ui/PageIcon'
import { ALIGN, MB } from '../lib/ui'
import { intro, storyline } from '../data/ucm'

function Blocks({ items }) {
  return items.map((item, i) => (
    <p key={i} className={`${MB[item.mb]} ${ALIGN[item.align]} max-md:mx-5`}>
      {item.content}
    </p>
  ))
}

export default function Ucm() {
  return (
    <>
      <section className="text-center">
        <div className="mx-auto flex max-w-[1120px] flex-col items-center px-5 pt-[67px] pb-7">
          <PageIcon />
          <h1 className="mb-[3px] max-md:mx-5">UCM - Undarfly Conceptional Multiverse</h1>
          <div className="flex w-full flex-col items-start">
            <Blocks items={intro} />
          </div>
        </div>
      </section>

      <section className="border-t-[3px] border-dashed border-divider text-center">
        <div className="mx-auto flex max-w-[1120px] flex-col items-start px-5 pt-[41px] pb-[75px]">
          <h1 className="mb-3 max-md:mx-5">Storyline: (spoilers ahead!)</h1>
          <Blocks items={storyline} />
        </div>
      </section>
    </>
  )
}
