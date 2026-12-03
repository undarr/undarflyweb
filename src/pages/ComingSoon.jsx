import { Link } from 'react-router-dom'

/** Stand-in for pages that haven't been converted yet (Profile, Story, Projects, Algeble, Decryptinator, UCM). */
export default function ComingSoon({ title }) {
  return (
    <section className="mx-auto flex max-w-[1120px] flex-col items-center px-5 py-[75px] text-center">
      <h1 className="text-5xl leading-none uppercase">{title}</h1>
      <p className="mt-4 mb-6">This page hasn’t been converted yet.</p>
      <Link to="/" className="font-bold tracking-[2px] text-link hover:text-link-hover">
        {'<'} Back home
      </Link>
    </section>
  )
}
