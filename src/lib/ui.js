// Class strings reused across pages (kept as full literals so Tailwind can see them).

/** Oxygen ".atomic-secondary-heading": 56px, 52px <=1120, 44px <=767, 40px <=479. */
export const secondaryHeading =
  'text-[40px] leading-[1.1] font-normal text-ink antialiased sm:text-[44px] md:text-[52px] nav:text-[56px]'

/** Small letter-spaced label above headings (Oswald 20px / 500 / .12em). */
export const eyebrow = 'font-display text-xl leading-[1.1] font-medium tracking-[0.12em] antialiased'

/** Block margins/alignments that the generated content carries. */
export const MB = { 0: 'mb-0', 12: 'mb-3', 34: 'mb-[34px]' }
export const ALIGN = { center: 'text-center', left: 'text-left' }
