import Hero from '../Components/Hero'
import About from '../Components/About'
import SkillList from '../Components/Skills'

export default function Details() {
  return (
    <div className="cinematic-landing">
      {/* Cinematic Hero Landing Experience */}
      <Hero />

      {/* About Section Anchor */}
      <div id="about" className="section-anchor">
        <div className="cinematic-container">
          <About />
        </div>
      </div>

      {/* Skills & Arsenal Section Anchor */}
      <div id="skills" className="section-anchor">
        <div className="cinematic-container">
          <SkillList />
        </div>
      </div>
    </div>
  )
}
