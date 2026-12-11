import Hero from './components/Hero.jsx'
import { Reveal } from './hooks.jsx'

const PILLARS = [
  ['Explore', 'Walk through 100+ student projects and immersive technology zones.'],
  ['Engage', 'Compete, build and play across <a href="#competitions">36 competitions</a>.'],
  ['Innovate', 'Meet mentors, incubators and industry on the way to your next big idea.'],
]

export default function Home() {
  return (
    <>
      <Hero />

      <section className="info" id="atharva">
        <Reveal><p className="kick">About the university</p><h2>Atharva University</h2></Reveal>
        <Reveal className="info-text">
          <p>Atharva University Mumbai stands out as Maharashtra State 1st Self-Financed Private Vertical University. Atharva University is established under the dynamic leadership of Hon. Shri. Sunil Rane, Executive President of Atharva Group of Institutes and Founder Secretary of Atharva Educational Trust.</p>
          <p>It is set up on a gigantic and spacious campus with beautiful green landscaping and ambience, state-of-the-art infrastructure and sophisticated equipment that blends contemporary and traditional architecture, situated in the heart of the Western suburbs at Malad, Mumbai.</p>
          <p>Atharva University will set new benchmarks in higher education by integrating advanced technology, research, and industry partnerships. Our goal is to create a future-ready academic environment that nurtures talent and innovation.</p>
        </Reveal>
      </section>

      <section className="info" id="techithon">
        <Reveal><p className="kick">About TECHITHON 2027, 28–30 January</p><h2>TECHITHON 2027</h2></Reveal>
        <Reveal className="info-text">
          <p>TECHITHON 2027 is a three-day, student-driven technology event at Atharva University, Mumbai, running from 28 to 30 January. It is built as a living technology ecosystem: a place where classroom ideas become working machines, and where students, industry and the public meet on the same floor.</p>
          <p>More than 100 student projects across AI, cybersecurity, hardware, software, IoT and robotics go on show, alongside immersive zones, live arenas and 36 competitions in robotics, gaming, coding, fintech, fun, cultural and board events.</p>
          <p>With 5,000+ visitors expected, it is made for students, curious visitors, company HR managers, incubation heads and government funding stakeholders.</p>
        </Reveal>
        <div className="pillars">
          {PILLARS.map(([title, text], i) => (
            <Reveal key={title} delay={i * 80}>
              <div className="card"><h3>{title}</h3><p>{text}</p></div>
            </Reveal>
          ))}
        </div>
        <div className="btn-row">
          <a className="btn" href="#competitions">Explore 36 competitions</a>
          <a className="btn btn-alt" href="#flagship-events">Explore flagship events</a>
          <a className="btn btn-alt" href="#schedule">View schedule</a>
          <a className="btn btn-alt" href="#register">Register to attend</a>
        </div>
      </section>
    </>
  )
}
