import PageIcon from '../components/ui/PageIcon'
import LinkRow from '../components/ui/LinkRow'

function GameFrame({ src, title }) {
  // Original: fixed 1000x600 iframe. Now shrinks on small screens instead of overflowing.
  return <iframe src={src} title={title} loading="lazy" className="mb-2 h-[600px] w-full max-w-[1000px] border-2 border-neutral-300" />
}

export default function Algeble() {
  return (
    <section className="text-center">
      <div className="mx-auto flex max-w-[1120px] flex-col items-center px-5 pt-[67px] pb-7">
        <PageIcon />
        <h1 className="mb-3 max-md:mx-5">Algeble - A Wordle format game</h1>

        <p className="mb-3.5 max-md:mx-5">
          This game is original created for a C++ project in HKU on March 2022,
          <br />
          The same game is then re-implemented with html, css and js on June 2022.
          <br />
          In the same month, a liar version is implemented to make the game more challenging.
          <br />
          Please click the "?" button at the top for more detailed rules.
        </p>

        <GameFrame src="https://algeble.undarr.com" title="Algeble" />
        <LinkRow
          links={[
            { label: 'Go to GitHub (c++)', href: 'https://github.com/undarr/algeble_cpp' },
            { label: 'Go to GitHub (web)', href: 'https://github.com/undarr/algeble' },
            { label: 'Go to gamesite', href: 'https://algeble.undarr.com/' },
          ]}
        />

        <p className="mb-3.5 max-md:mx-5">
          In March/April 2024, a suggestion was given to reveal the final answer and to guess the equation, giving
          more flexibility.
          <br />
          In February 2025, the suggestion was taken and implemented, creating Algeble 2.
        </p>

        <GameFrame src="https://algeble2.undarr.com" title="Algeble 2" />
        <LinkRow
          links={[
            { label: 'Go to GitHub (web)', href: 'https://github.com/undarr/algeble2' },
            { label: 'Go to gamesite', href: 'https://algeble2.undarr.com/' },
          ]}
        />
      </div>
    </section>
  )
}
