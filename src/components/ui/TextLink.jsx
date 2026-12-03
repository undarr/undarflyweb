import { Link } from 'react-router-dom'

/** In-copy link: black + underlined like Oxygen's default. Internal paths use the router. */
export default function TextLink({ href, children, className = '' }) {
  const classes = `text-black underline ${className}`
  if (href.startsWith('/')) {
    return (
      <Link to={href} className={classes}>
        {children}
      </Link>
    )
  }
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
      {children}
    </a>
  )
}
