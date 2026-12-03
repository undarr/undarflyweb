export default function Hero({ title, tagline }) {
  return (
    <section
      id="hero"
      className="min-h-[400px] bg-black bg-[url('/images/abcd-2.png')] bg-cover bg-left-top bg-repeat text-center"
    >
      <div className="mx-auto flex max-w-[1120px] flex-col items-center px-5 pt-[75px] pb-20 sm:pb-[22px]">
        {/* pt-[1em] reproduces the leading <br> Oxygen put inside the headline */}
        <h1 className="pt-[1em] font-display text-[48px] leading-none font-bold text-brand uppercase [text-shadow:2px_2px_0_#000] sm:text-[64px] md:text-[110px]">
          {title}
        </h1>
        <p className="font-display text-[32px] leading-[1.3] font-medium tracking-[7px] text-brand uppercase [text-shadow:1px_1px_0_#000]">
          {tagline}
        </p>
      </div>
    </section>
  )
}
