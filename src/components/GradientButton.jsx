/** Oxygen ".conference-main-button": olive gradient, grows + shadow on hover. */
export default function GradientButton({ href, children, className = '' }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-block bg-linear-to-br from-olive-light to-olive px-6 pt-4 pb-5 text-center text-xl leading-[1.2] font-bold tracking-[2px] text-white transition-all duration-200 ease-[ease] hover:scale-105 hover:shadow-[0_10px_40px_rgba(0,0,0,0.2)] ${className}`}
    >
      {children}
    </a>
  )
}
