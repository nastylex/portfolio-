import { ArrowDown, ArrowDownRight, ArrowUpRight, Asterisk, Plus } from 'lucide-react'
import { AgentCursors } from './agent-cursors'

type Profile = { name: string; alias: string; role: string; introduction: string; about: string; location: string; education: string; email: string }
type Interest = { title: string; description: string; order: number }

export function AgenticPortfolio({ profile, interests }: { profile: Profile; interests: Interest[] }) {
  return <main className="agentic-portfolio font-mono" id="top">
    <header className="agent-header shell">
      <a href="#top" className="agent-brand" aria-label="Nastylex, back to top"><span className="brand-symbol"><Plus size={18} /></span> NASTYLEX<span className="accent-text">.</span></a>
      <nav aria-label="Main navigation" className="agent-nav"><a href="#about">ABOUT</a><a href="#interests">INTERESTS</a><a href="#contact">CONTACT <ArrowUpRight size={14} /></a></nav>
      <span className="header-index">[ PORTFOLIO / 2026 ]</span>
    </header>

    <section className="agent-hero shell" aria-labelledby="hero-title">
      <div className="hero-topline"><span><span className="live-dot" /> INDEPENDENT MIND. ALWAYS BUILDING.</span><span>UGANDA &nbsp; / &nbsp; EARTH</span></div>
      <div className="portfolio-title-wrap"><p className="portfolio-title" aria-hidden="true">PORTFOLIO</p><span className="title-registration">®</span></div>
      <AgentCursors />
      <div className="hero-content">
        <div className="identity-block"><p className="hello-script">Hello, I&apos;m</p><h1 id="hero-title">{profile.alias.toUpperCase()}<span>.</span></h1><p className="real-name">{profile.name.toUpperCase()} <span>↗</span></p><div className="role-line"><span className="live-dot" /><span>{profile.role.toUpperCase()}</span><span className="typing-caret" /></div><p className="agent-intro">{profile.introduction}</p><div className="agent-actions"><a className="agent-button" href="#contact">LET&apos;S CONNECT <ArrowUpRight size={17} /></a><a className="agent-text-link" href="#interests">EXPLORE MY WORLD <ArrowDownRight size={17} /></a></div></div>
        <div className="hero-note"><div className="note-top"><span>FIELD NOTES / 001</span><Asterisk size={19} /></div><p>Curiosity is the<br /><strong>starting point.</strong></p><div className="note-bottom"><span>LEARN. BUILD. REPEAT.</span><span>✳</span></div></div>
      </div>
      <div className="hero-bottom"><span><ArrowDown size={16} /> SCROLL TO EXPLORE</span><span>DESIGNED TO KEEP MOVING <span className="accent-text">✳</span></span></div>
    </section>

    <section className="agent-section about-section shell" id="about"><div className="section-label"><span>01 / ABOUT ME</span><span>THE PERSON BEHIND THE SCREEN</span></div><div className="about-layout" data-build><h2>CURIOUS BY<br /><span>DESIGN.</span></h2><div className="about-copy"><p className="mini-label"><span className="live-dot" /> A LITTLE CONTEXT</p><p>{profile.about}</p><div className="about-facts"><div><span>BASED IN</span><strong>{profile.location}</strong></div><div><span>LEARNING AT</span><strong>{profile.education}</strong></div></div></div></div></section>

    <section className="agent-section interest-section" id="interests"><div className="shell"><div className="section-label"><span>02 / WHAT I&apos;M INTO</span><span>THE RABBIT HOLES</span></div><div className="section-heading" data-build><h2>ALWAYS<br /><span>EXPLORING.</span></h2><p>Big questions. New skills. A growing list of things I can&apos;t stop learning about.</p></div><div className="interest-list">{interests.map((interest) => <article className="interest-row" key={interest.title} data-build><span className="interest-index">0{interest.order} /</span><h3>{interest.title}</h3><p>{interest.description}</p><ArrowUpRight size={20} /></article>)}</div></div></section>

    <section className="agent-section contact-section-agent shell" id="contact"><div className="section-label"><span>03 / SAY HELLO</span><span>GOOD IDEAS START SOMEWHERE</span></div><div className="contact-layout" data-build><div><p className="hello-script">Have something in mind?</p><h2>LET&apos;S MAKE<br /><span>IT HAPPEN.</span></h2></div><a className="contact-arrow" href={`mailto:${profile.email}`} aria-label={`Email ${profile.name}`}><ArrowUpRight size={36} /></a></div><div className="contact-links"><a href={`mailto:${profile.email}`}>{profile.email} <ArrowUpRight size={16} /></a><div><a href="https://github.com/nastylex" target="_blank" rel="noreferrer">GITHUB ↗</a><a href="https://instagram.com/lesli_e_16" target="_blank" rel="noreferrer">INSTAGRAM ↗</a><a href="https://linkedin.com/in/laker-leslie-jordan" target="_blank" rel="noreferrer">LINKEDIN ↗</a></div></div></section>
    <footer className="agent-footer shell"><span>© 2026 NASTYLEX</span><span>MADE WITH CURIOSITY <span className="accent-text">✳</span></span><a href="#top">BACK TO TOP ↑</a></footer>
  </main>
}
