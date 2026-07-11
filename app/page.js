import Thumb from './components/Thumb';
import ThemeToggle from './components/ThemeToggle';
import {
  profile, stats, longform, shortform, services, skills, tags, testimonials,
  about, process, faqs,
} from './data';

const serif = { fontFamily: "'Instrument Serif', serif" };

export default function Home() {
  return (
    <div className="container" style={{ maxWidth: 1240, margin: '0 auto', padding: '0 48px' }}>

      {/* NAV */}
      <nav className="nav" style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '32px 0', position: 'sticky', top: 0,
        background: 'var(--nav-bg)', backdropFilter: 'blur(12px)', zIndex: 50,
      }}>
        <div style={{ ...serif, fontSize: 26, letterSpacing: '0.2px' }}>{profile.name}</div>
        <div className="nav-links" style={{ display: 'flex', gap: 36, alignItems: 'center', fontSize: 14, letterSpacing: '0.3px' }}>
          <a className="nav-link-hide" href="#work">Work</a>
          <a className="nav-link-hide" href="#services">Services</a>
          <a className="nav-link-hide" href="#skills">Skills</a>
          <a className="nav-link-hide" href="#about">About</a>
          <a className="btn" href="#contact" style={{ border: '1px solid var(--ink)', padding: '9px 20px', borderRadius: 100 }}>Get in touch</a>
          <ThemeToggle />
        </div>
      </nav>

      {/* HERO */}
      <header className="hero" style={{ padding: '90px 0 70px', borderBottom: '1px solid var(--border)' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10, fontSize: 13, letterSpacing: '0.4px', color: 'var(--subtle)', marginBottom: 40 }}>
          <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#2E8B57', display: 'inline-block' }} />
          Available for freelance projects
        </div>
        <h1 className="hero-title" style={{ ...serif, fontWeight: 400, fontSize: 92, lineHeight: 0.98, letterSpacing: '-1px', maxWidth: 900 }}>
          Video editor crafting stories that <span style={{ fontStyle: 'italic', color: 'var(--accent)' }}>hold attention</span>.
        </h1>
        <p className="hero-sub" style={{ fontSize: 19, lineHeight: 1.6, color: 'var(--muted)', maxWidth: 560, marginTop: 34 }}>{profile.tagline}</p>
        <div style={{ display: 'flex', gap: 16, marginTop: 44, flexWrap: 'wrap' }}>
          <a href="#work" style={{ background: 'var(--ink)', color: 'var(--bg)', padding: '15px 30px', borderRadius: 100, fontSize: 15, fontWeight: 500 }}>View selected work</a>
          <a href="#contact" style={{ padding: '15px 30px', borderRadius: 100, fontSize: 15, fontWeight: 500, border: '1px solid var(--border-2)' }}>Start a project</a>
        </div>
        <div className="stats" style={{ display: 'flex', gap: 64, marginTop: 72, flexWrap: 'wrap' }}>
          {stats.map((s, i) => (
            <div key={i}>
              <div className="stat-value" style={{ ...serif, fontSize: 46, lineHeight: 1 }}>{s.value}</div>
              <div style={{ fontSize: 13, color: 'var(--subtle)', marginTop: 8, letterSpacing: '0.3px' }}>{s.label}</div>
            </div>
          ))}
        </div>
      </header>

      {/* WORK */}
      <section id="work" className="section" style={{ padding: '96px 0 40px' }}>
        <div className="work-head" style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 48 }}>
          <div>
            <div style={{ fontSize: 13, letterSpacing: '1.5px', color: 'var(--accent)', textTransform: 'uppercase', marginBottom: 14 }}>Selected Work</div>
            <h2 className="section-title" style={{ ...serif, fontWeight: 400, fontSize: 56, lineHeight: 1 }}>Featured projects</h2>
          </div>
          <div className="work-head-note" style={{ fontSize: 14, color: 'var(--subtle)', maxWidth: 260, textAlign: 'right' }}>A cross-section of long-form, commercial, and social work.</div>
        </div>

        <div className="longform-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 28 }}>
          {longform.map((proj, i) => (
            <div key={i}>
              <Thumb image={proj.image} href={proj.href} ratio="16/9" playSize={62}>
                <div style={{ position: 'absolute', top: 14, left: 14, background: 'rgba(22,19,15,0.82)', color: '#F4F1EA', fontSize: 11, letterSpacing: '0.5px', padding: '6px 12px', borderRadius: 100, backdropFilter: 'blur(4px)', pointerEvents: 'none' }}>{proj.tag}</div>
              </Thumb>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginTop: 18 }}>
                <h3 style={{ fontSize: 21, fontWeight: 600 }}>{proj.title}</h3>
                <span style={{ fontSize: 13, color: 'var(--subtle)' }}>{proj.meta}</span>
              </div>
              <p style={{ fontSize: 15, color: 'var(--muted)', lineHeight: 1.55, marginTop: 8 }}>{proj.desc}</p>
            </div>
          ))}
        </div>

        <div style={{ marginTop: 72 }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 14, marginBottom: 28 }}>
            <h3 style={{ ...serif, fontWeight: 400, fontSize: 34 }}>Short-form & social</h3>
            <span style={{ fontSize: 13, color: 'var(--subtle)' }}>Vertical edits built for retention</span>
          </div>
          <div className="shortform-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 22 }}>
            {shortform.map((clip, i) => (
              <Thumb key={i} image={clip.image} href={clip.href} ratio="9/16" playSize={50}>
                <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '40px 16px 16px', background: 'linear-gradient(to top, rgba(22,19,15,0.85), transparent)', pointerEvents: 'none' }}>
                  <div style={{ color: '#F4F1EA', fontSize: 15, fontWeight: 600 }}>{clip.title}</div>
                  <div style={{ color: 'rgba(244,241,234,0.7)', fontSize: 12, marginTop: 3 }}>{clip.meta}</div>
                </div>
              </Thumb>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="section" style={{ padding: '96px 0', borderTop: '1px solid var(--border)' }}>
        <div style={{ fontSize: 13, letterSpacing: '1.5px', color: 'var(--accent)', textTransform: 'uppercase', marginBottom: 14 }}>Services</div>
        <h2 className="section-title" style={{ ...serif, fontWeight: 400, fontSize: 56, lineHeight: 1, marginBottom: 54 }}>What I can do for you</h2>
        <div className="services-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }}>
          {services.map((svc, i) => (
            <div key={i} className="service-card" style={{ border: '1px solid var(--border)', borderRadius: 18, padding: '34px 30px', background: 'var(--card)', display: 'flex', flexDirection: 'column', minHeight: 340 }}>
              <div style={{ ...serif, fontSize: 30, color: 'var(--accent)' }}>{svc.num}</div>
              <h3 style={{ fontSize: 23, fontWeight: 600, marginTop: 20 }}>{svc.title}</h3>
              <p style={{ fontSize: 15, color: 'var(--muted)', lineHeight: 1.6, marginTop: 12, flexGrow: 1 }}>{svc.desc}</p>
              <div style={{ marginTop: 24, paddingTop: 20, borderTop: '1px solid var(--border)', display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {svc.deliverables.map((d, j) => (
                  <span key={j} style={{ fontSize: 12, color: 'var(--muted)', background: 'var(--chip)', borderRadius: 100, padding: '6px 13px' }}>{d}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="section" style={{ padding: '96px 0', borderTop: '1px solid var(--border)' }}>
        <div style={{ maxWidth: 900 }}>
          <div style={{ fontSize: 13, letterSpacing: '1.5px', color: 'var(--accent)', textTransform: 'uppercase', marginBottom: 14 }}>About</div>
          <h2 className="section-title" style={{ ...serif, fontWeight: 400, fontSize: 56, lineHeight: 1.02 }}>Hi, I&rsquo;m {profile.name} &mdash; I cut video that <span style={{ fontStyle: 'italic', color: 'var(--accent)' }}>keeps people watching</span>.</h2>
          <p style={{ fontSize: 17, lineHeight: 1.65, color: 'var(--muted)', marginTop: 26 }}>{about.p1}</p>
          <p style={{ fontSize: 17, lineHeight: 1.65, color: 'var(--muted)', marginTop: 18 }}>{about.p2}</p>
          <div style={{ display: 'flex', gap: 48, marginTop: 40, flexWrap: 'wrap' }}>
            {about.facts.map((f, i) => (
              <div key={i}>
                <div style={{ fontSize: 12, color: 'var(--subtle)', letterSpacing: '0.4px', textTransform: 'uppercase' }}>{f.label}</div>
                <div style={{ fontSize: 18, fontWeight: 600, marginTop: 6 }}>{f.value}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section id="process" className="section" style={{ padding: '96px 0', borderTop: '1px solid var(--border)' }}>
        <div style={{ fontSize: 13, letterSpacing: '1.5px', color: 'var(--accent)', textTransform: 'uppercase', marginBottom: 14 }}>Process</div>
        <h2 className="section-title" style={{ ...serif, fontWeight: 400, fontSize: 56, lineHeight: 1, marginBottom: 12 }}>How we&rsquo;ll work together</h2>
        <p style={{ fontSize: 16, color: 'var(--muted)', lineHeight: 1.6, maxWidth: 520, marginBottom: 60 }}>A simple, predictable rhythm from first message to final export — so you always know what happens next.</p>
        <div className="services-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 28 }}>
          {process.map((step, i) => (
            <div key={i} style={{ position: 'relative', paddingTop: 34 }}>
              <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2, background: 'var(--border)' }} />
              <div style={{ position: 'absolute', top: -6, left: 0, width: 14, height: 14, borderRadius: '50%', background: 'var(--accent)' }} />
              <div style={{ ...serif, fontSize: 30, color: 'var(--accent)' }}>{step.num}</div>
              <div style={{ fontSize: 12, color: 'var(--subtle)', letterSpacing: '0.4px', textTransform: 'uppercase', marginTop: 8 }}>{step.when}</div>
              <h3 style={{ fontSize: 21, fontWeight: 600, marginTop: 12 }}>{step.title}</h3>
              <p style={{ fontSize: 15, color: 'var(--muted)', lineHeight: 1.6, marginTop: 10 }}>{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="section" style={{ padding: '96px 0', borderTop: '1px solid var(--border)' }}>
        <div className="skills-grid" style={{ display: 'grid', gridTemplateColumns: '0.85fr 1.15fr', gap: 72, alignItems: 'start' }}>
          <div>
            <div style={{ fontSize: 13, letterSpacing: '1.5px', color: 'var(--accent)', textTransform: 'uppercase', marginBottom: 14 }}>Toolkit</div>
            <h2 className="section-title" style={{ ...serif, fontWeight: 400, fontSize: 56, lineHeight: 1 }}>Software & skills</h2>
            <p style={{ fontSize: 16, color: 'var(--muted)', lineHeight: 1.6, marginTop: 24 }}>Two years editing daily across the Adobe and DaVinci ecosystems — comfortable owning a cut from raw footage to color, sound, and final delivery.</p>
          </div>
          <div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
              {skills.map((skill, i) => (
                <div key={i}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 9 }}>
                    <span style={{ fontSize: 16, fontWeight: 500 }}>{skill.name}</span>
                    <span style={{ fontSize: 13, color: 'var(--subtle)' }}>{skill.level}</span>
                  </div>
                  <div style={{ height: 5, background: 'var(--thumb)', borderRadius: 100, overflow: 'hidden' }}>
                    <div style={{ height: '100%', background: 'var(--accent)', borderRadius: 100, width: skill.pct }} />
                  </div>
                </div>
              ))}
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 36 }}>
              {tags.map((t, i) => (
                <span key={i} style={{ border: '1px solid var(--border-2)', borderRadius: 100, padding: '8px 16px', fontSize: 13, color: 'var(--muted)' }}>{t}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section id="testimonials" className="section" style={{ padding: '96px 0', borderTop: '1px solid var(--border)' }}>
        <div style={{ fontSize: 13, letterSpacing: '1.5px', color: 'var(--accent)', textTransform: 'uppercase', marginBottom: 14 }}>Kind words</div>
        <h2 className="section-title" style={{ ...serif, fontWeight: 400, fontSize: 56, lineHeight: 1, marginBottom: 54 }}>What clients say</h2>
        <div className="testimonials-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }}>
          {testimonials.map((q, i) => (
            <figure key={i} style={{ border: '1px solid var(--border)', borderRadius: 18, padding: '32px 30px', background: 'var(--card)' }}>
              <blockquote style={{ fontSize: 17, lineHeight: 1.55, color: 'var(--ink)' }}>&ldquo;{q.text}&rdquo;</blockquote>
              <figcaption style={{ marginTop: 26, paddingTop: 20, borderTop: '1px solid var(--border)' }}>
                <div style={{ fontSize: 14, fontWeight: 600 }}>{q.name}</div>
                <div style={{ fontSize: 12, color: 'var(--subtle)', marginTop: 2 }}>{q.role}</div>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="section" style={{ padding: '96px 0', borderTop: '1px solid var(--border)' }}>
        <div className="skills-grid" style={{ display: 'grid', gridTemplateColumns: '0.85fr 1.15fr', gap: 72, alignItems: 'start' }}>
          <div>
            <div style={{ fontSize: 13, letterSpacing: '1.5px', color: 'var(--accent)', textTransform: 'uppercase', marginBottom: 14 }}>FAQ</div>
            <h2 className="section-title" style={{ ...serif, fontWeight: 400, fontSize: 56, lineHeight: 1 }}>Good to know</h2>
            <p style={{ fontSize: 16, color: 'var(--muted)', lineHeight: 1.6, marginTop: 24 }}>Still have a question? Drop me a line and I&rsquo;ll get back within a day.</p>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {faqs.map((item, i) => (
              <details key={i} style={{ borderTop: '1px solid var(--border)', padding: '24px 0' }}>
                <summary style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 24, cursor: 'pointer', listStyle: 'none', fontSize: 20, fontWeight: 600, color: 'var(--ink)' }}>
                  {item.q}
                  <span style={{ ...serif, fontSize: 30, color: 'var(--accent)', lineHeight: 1, flexShrink: 0 }}>+</span>
                </summary>
                <p style={{ fontSize: 16, lineHeight: 1.65, color: 'var(--muted)', marginTop: 16, maxWidth: 620 }}>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT — fixed dark panel in both themes */}
      <section id="contact" className="section" style={{ padding: '100px 0 40px', borderTop: '1px solid var(--border)' }}>
        <div className="contact-card" style={{ background: '#16130F', borderRadius: 26, padding: '80px 64px', color: '#F4F1EA', position: 'relative', overflow: 'hidden' }}>
          <div style={{ fontSize: 13, letterSpacing: '1.5px', color: '#E88A63', textTransform: 'uppercase', marginBottom: 20 }}>Let&apos;s work together</div>
          <h2 className="contact-title" style={{ ...serif, fontWeight: 400, fontSize: 68, lineHeight: 1, maxWidth: 720 }}>Got footage that deserves a <span style={{ fontStyle: 'italic', color: '#E88A63' }}>better cut</span>?</h2>
          <p className="contact-sub" style={{ fontSize: 18, color: 'rgba(244,241,234,0.72)', maxWidth: 500, marginTop: 26, lineHeight: 1.6 }}>Tell me about your project and I&apos;ll get back to you within a day. No project too small.</p>
          <div className="contact-actions" style={{ display: 'flex', gap: 16, marginTop: 44, flexWrap: 'wrap' }}>
            <a href={`mailto:${profile.email}`} style={{ background: '#C8542B', color: '#F4F1EA', padding: '16px 32px', borderRadius: 100, fontSize: 16, fontWeight: 500 }}>{profile.email}</a>
            <a href="#" style={{ border: '1px solid rgba(244,241,234,0.3)', color: '#F4F1EA', padding: '16px 32px', borderRadius: 100, fontSize: 16, fontWeight: 500 }}>Download showreel</a>
          </div>
          <div style={{ display: 'flex', gap: 28, marginTop: 56, fontSize: 14, color: 'rgba(244,241,234,0.7)' }}>
            <a href="#">Instagram</a>
            <a href="#">YouTube</a>
            <a href="#">LinkedIn</a>
            <a href="#">Behance</a>
          </div>
        </div>
        <footer className="footer" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '40px 0', fontSize: 13, color: 'var(--subtle)', flexWrap: 'wrap', gap: 12 }}>
          <span>© 2026 {profile.name}. Video editor & storyteller.</span>
          <span>Designed & edited with care.</span>
        </footer>
      </section>

    </div>
  );
}
