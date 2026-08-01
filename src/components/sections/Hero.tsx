import { Link } from 'react-router'
import { TiltCard } from '../ui/TiltCard'

export function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="hero-bg-accent" aria-hidden="true" />
      <div className="container">
        <div className="hero-content">
          <p className="hero-greeting">Hello, I&apos;m</p>
          <h1 className="hero-title">
            Bir <span className="highlight">Mehto</span>
          </h1>
          <div className="hero-role-row">
            <span className="hero-role">Flutter Developer</span>
            <span className="hero-availability" aria-label="Available for work">
              <span className="hero-availability-dot" />
              Available
            </span>
          </div>
          <p className="hero-sub">
            3+ years shipping Flutter apps to production &mdash; from IoT dashboards
            to digital signage platforms used by hundreds of businesses daily.
          </p>
          <div className="hero-stats">
            <span className="hero-stat"><strong>3+</strong> years</span>
            <span className="hero-stat-sep" aria-hidden="true" />
            <span className="hero-stat"><strong>16+</strong> apps shipped</span>
            <span className="hero-stat-sep" aria-hidden="true" />
            <span className="hero-stat"><strong>8</strong> clients</span>
          </div>
          <div className="hero-actions">
            <Link to="/projects" className="btn btn-primary">View Work</Link>
            <a href="#contact" className="btn btn-outline">Get in Touch</a>
            <a href="/resume.pdf" className="btn btn-outline-accent" target="_blank" rel="noopener noreferrer">Resume</a>
          </div>
        </div>

        <div className="hero-widget">
          <TiltCard className="hero-code-card" maxTilt={6}>
            <div className="tilt-card-header">
              <span className="tilt-dot tilt-dot--red" />
              <span className="tilt-dot tilt-dot--yellow" />
              <span className="tilt-dot tilt-dot--green" />
              <span className="tilt-card-title">app.dart</span>
            </div>
            <div className="tilt-card-body">
              <div className="code-line"><span className="kw">class</span> <span className="fn">MyApp</span> <span className="kw">extends</span> <span className="fn">StatelessWidget</span> {'{'}</div>
              <div className="code-line indent-1"><span className="kw">@override</span></div>
              <div className="code-line indent-1"><span className="fn">Widget</span> <span className="fn">build</span>(<span className="fn">BuildContext</span> context) {'{'}</div>
              <div className="code-line indent-2"><span className="kw">return</span> <span className="fn">MaterialApp</span>(</div>
              <div className="code-line indent-2">  <span className="key">title</span>: <span className="str">'Bir Mehto'</span>,</div>
              <div className="code-line indent-2">  <span className="key">theme</span>: <span className="fn">AppTheme</span>.dark,</div>
              <div className="code-line indent-2">  <span className="key">home</span>: <span className="kw">const</span> <span className="fn">Portfolio</span>(),</div>
              <div className="code-line indent-2">);</div>
              <div className="code-line indent-1">{'}'}</div>
              <div className="code-line">{'}'}</div>
            </div>
          </TiltCard>
        </div>
      </div>
    </section>
  )
}
