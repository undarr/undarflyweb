import Hero from '../components/Hero'
import QuoteBanner from '../components/QuoteBanner'
import LearnMore from '../components/LearnMore'
import { hero, quote, learnMore } from '../data/site'

export default function Home() {
  return (
    <>
      <Hero {...hero} />
      <QuoteBanner {...quote} />
      <LearnMore {...learnMore} />
    </>
  )
}
