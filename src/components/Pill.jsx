const COLORS = {
  red: 'bg-pill-red',
  pink: 'bg-pill-pink',
  blue: 'bg-pill-blue',
  purple: 'bg-pill-purple',
  orange: 'bg-pill-orange',
}

/** Rounded 80%-wide row used for grades, courses and work history. */
export default function Pill({ color, large = false, text, grade }) {
  return (
    <li
      className={`mb-[5px] w-4/5 rounded-[20px] py-[5px] font-pill text-white whitespace-pre-line ${COLORS[color]} ${
        large ? 'pl-[15px] text-[18px]' : 'px-[15px] text-[15px]'
      }`}
    >
      {text}
      {grade && (
        <>
          {' '}
          <b>{grade}</b>
        </>
      )}
    </li>
  )
}
