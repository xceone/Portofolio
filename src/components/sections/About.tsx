import { reveal } from '@/lib/motion'
import { profile } from '@/data/profile'
import Desk from '@/components/about/Desk'
import './profile.css'

export default function About() {
  return (
    <section id="about" className="paper">
      <div className="wrap bio">
        <div ref={reveal}>
          <h2 className="eyebrow">About me</h2>
          <p className="quote">
            I like making things I can <em>play with.</em>
          </p>
          <p>
            Sometimes that’s a train I can take apart in Blender. Sometimes it’s a humidity sensor wired to a dashboard,
            so I can see how the air changes through the day.
          </p>
          <p>
            I study computer science in {profile.location.country}. Lately I’ve been working on the little details that
            help someone find their way around a game or a website.
          </p>
        </div>
        <div className="desk" ref={reveal}>
          {profile.portrait ? <img src={profile.portrait} alt={profile.name} loading="lazy" /> : <Desk />}
        </div>
      </div>
    </section>
  )
}
