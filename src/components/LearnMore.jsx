import { Link } from 'react-router-dom'

export default function LearnMore({ label, cards }) {
  return (
    <section>
      <div className="mx-auto flex max-w-[1120px] flex-col items-center px-5 pt-[75px] pb-20 text-center md:pt-[37px] md:pb-[34px]">
        <p className="mb-1.5 text-xl leading-[1.1] font-medium tracking-[0.12em] text-steel antialiased">{label}</p>

        <ul className="flex w-full flex-wrap justify-center">
          {cards.map(({ to, caption, image, imageClass = '' }) => (
            <li key={to} className="w-full p-5 lg:w-1/3">
              <Link to={to} className="group flex flex-col items-start">
                {/* 182px image with a steel-blue wash on hover (Oxygen "popup": 60px + 122px padding) */}
                <div className="relative h-[182px] w-full overflow-hidden bg-mist">
                  <img src={image} alt="" loading="lazy" className={`absolute inset-0 size-full object-cover ${imageClass}`} />
                  <div className="absolute inset-0 bg-steel/80 opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100" />
                </div>
                <p className="mt-1.5 text-center text-lg leading-[1.6] font-normal text-charcoal antialiased">{caption}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
