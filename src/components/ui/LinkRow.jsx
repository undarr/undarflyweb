import TextLink from './TextLink'

/** "Go to GitHub / Go to gamesite" row: inline on >=768px, stacked below. */
export default function LinkRow({ links }) {
  return (
    <div className="mb-5 flex flex-col items-center text-center md:flex-row">
      {links.map(({ label, href }, i) => (
        <TextLink key={href} href={href} className={`w-full md:w-auto ${i < links.length - 1 ? 'mr-2.5' : ''}`}>
          {label}
        </TextLink>
      ))}
    </div>
  )
}
