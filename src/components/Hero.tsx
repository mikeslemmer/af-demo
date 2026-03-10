import './Hero.css'

interface HeroProps {
  totalTutors: number
}

export function Hero({ totalTutors }: HeroProps) {
  return (
    <section className="hero">
      <div className="hero-inner">
        <h1 className="hero-title">Online French tutors & teachers for private classes</h1>
        <p className="hero-subtitle">
          Looking for private French classes online? Choose from {totalTutors.toLocaleString()}{' '}
          highly-rated French tutors (average rating: 4.93/5) for private classes focused on your
          language learning goals, whether that's speaking skills, general fluency or exam
          preparation. Enroll today and benefit from free tutor replacement until you're fully
          satisfied.
        </p>
      </div>
    </section>
  )
}
