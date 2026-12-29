export default function Experience() {
  return <section className="wrap history" id="experience">
    <div>
      <h2 className="section-label">Experience</h2>
      <article>
        <small>May 2025 – Jan 2026</small>
        <h3>AI Engineer Intern</h3>
        <strong>Global Knowledge Technologies</strong>
        <p>I built APIs that connected internal tools to language models and used agent development kits to automate workflows across multiple agents.</p>
      </article>
      <article>
        <small>Jul – Aug 2024</small>
        <h3>Cybersecurity Intern</h3>
        <strong>Zero Touch Cyber</strong>
        <p>I conducted security assessments and learned to identify vulnerabilities and evaluate mitigations.</p>
      </article>
    </div>
    <div id="awards">
      <h2 className="section-label">Hackathons</h2>
      <article>
        <small>Winner</small>
        <h3>Monad Web3 Hackathon</h3>
        <p>I designed and built a dashboard on Monad for the online competition.</p>
      </article>
      <article>
        <small>2nd place · Week 3</small>
        <h3>Nansen AI CLI Challenge</h3>
        <p>I built GhostNet to spot coordinated moves across wallets and send a Telegram alert when a cluster trades in sync.</p>
        <a href="/builds/ghostnet">Explore GhostNet →</a>
      </article>
    </div>
  </section>
}
