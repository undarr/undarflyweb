import { Fragment } from 'react'

export default function QuoteBanner({ href, lines, attribution }) {
  return (
    <section className="bg-sage">
      <div className="mx-auto flex max-w-[1120px] flex-col items-center px-5 pt-8 pb-[30px]">
        <a
          href={href}
          className="mb-1.5 inline-block text-center text-xl leading-[1.1] font-medium tracking-[0.12em] text-white italic antialiased"
        >
          {lines.map((line, i) => (
            <Fragment key={i}>
              {i === 0 && '"'}
              {line}
              {i === lines.length - 1 && '"'}
              <br />
            </Fragment>
          ))}
          {attribution}
        </a>
      </div>
    </section>
  )
}
