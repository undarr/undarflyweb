import { Book, Code, Globe, Plus, Star } from 'lucide-react'
import TextLink from '../components/ui/TextLink'
import { eyebrow, secondaryHeading } from '../lib/ui'

// FontAwesome glyphs (plus, code) are heavy; Linearicons (earth, star, book) are thin.
const projects = [
  {
    icon: Plus,
    stroke: 3.5,
    title: 'Algeble 1 & 2',
    text: 'Algeble is a wordle format game, where the user guesses the solution to a hidden equation.',
    href: '/algeble',
  },
  {
    icon: Code,
    stroke: 3,
    title: 'Decryptinator',
    text: 'Decryptinator is a strategic typing game programmed in React.js as a self-learning project.',
    href: '/decryptinator',
  },
  {
    icon: Globe,
    stroke: 1.5,
    title: 'UCM',
    text: 'UCM (Undarfly Conceptional Multiverse) is a conceptional multiverse that attempts to link multiple projects into a same scope.',
    href: '/ucm',
  },
]

const more = [
  {
    icon: Star,
    stroke: 1.5,
    title: 'Cryptic Wordle',
    text: (
      <>
        Cryptic Wordle is a game combining <TextLink href="https://www.minutecryptic.com/">Minute Cryptic</TextLink>{' '}
        and <TextLink href="https://www.nytimes.com/games/wordle/index.html">Wordle</TextLink>
      </>
    ),
    href: 'https://ucrypticwordle.netlify.app/',
  },
  {
    icon: Book,
    stroke: 1.5,
    title: 'U刊',
    text: 'A magazine summarizing my ULife',
    href: 'https://drive.google.com/file/d/1EtBFnKiDK0WFxRWno-R8PUzGkpWnlP1W/view?usp=sharing',
  },
]

function ProjectCard({ icon: Icon, stroke, title, text, href }) {
  return (
    <li className="flex w-full flex-col items-start p-5 lg:w-1/3">
      <Icon aria-hidden="true" strokeWidth={stroke} className="size-[55px]" />
      <h3>{title}</h3>
      <p className="text-left">{text}</p>
      <TextLink href={href} className="mt-6">
        Check out more
      </TextLink>
    </li>
  )
}

export default function Projects() {
  return (
    <section className="text-center">
      <div className="mx-auto flex max-w-[1120px] flex-col items-center px-5 py-[120px]">
        {/* White on white in the original too; kept as-is. */}
        <h4 className={`${eyebrow} mb-1.5 text-white`}>GET STARTED</h4>
        <h2 className={`${secondaryHeading} mb-[60px]`}>Projects</h2>

        <ul className="flex w-full flex-col lg:flex-row">
          {projects.map((p) => (
            <ProjectCard key={p.title} {...p} />
          ))}
        </ul>
        <ul className="flex w-full flex-col lg:flex-row lg:justify-center">
          {more.map((p) => (
            <ProjectCard key={p.title} {...p} />
          ))}
        </ul>
      </div>
    </section>
  )
}
