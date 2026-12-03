import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-[1120px] flex-col items-center px-5 py-[75px] text-center">
      <h1>Page not found</h1>
      <Link to="/" className="mt-6 font-bold tracking-[2px] text-link hover:text-link-hover">
        {'<'} Back home
      </Link>
    </section>
  )
}
