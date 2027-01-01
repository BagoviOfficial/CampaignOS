const pillars = [
  { number: "01", title: "Organisation workspaces", description: "Separate, permission-controlled environments for parties, candidates and campaign teams." },
  { number: "02", title: "Campaign operations", description: "A structured foundation for planning, coordination, approvals and financial oversight." },
  { number: "03", title: "Trust and compliance", description: "Privacy-conscious design, auditable actions and provider-policy-aware integrations." },
];

export default function HomePage() {
  return (
    <main>
      <nav className="nav">
        <a className="brand" href="/" aria-label="CampaignOS home"><span className="brand-mark">C</span> CAMPAIGN<span>OS</span></a>
        <span className="nav-note">A BAGOVI TECHNOLOGIES PRODUCT</span>
      </nav>
      <section className="hero">
        <div className="eyebrow"><span className="pulse" /> CAMPAIGN OPERATIONS PLATFORM</div>
        <h1>Organise the work.<br /><em>Own the strategy.</em></h1>
        <p className="intro">A secure operational workspace for political parties, candidates and authorised campaign teams. Built for coordination, accountability and responsible digital campaigning.</p>
        <div className="hero-actions"><a className="primary" href="#platform">Explore the platform <span>↗</span></a><span className="status">FOUNDATION RELEASE · IN DEVELOPMENT</span></div>
        <div className="hero-index"><span>01 / PLATFORM</span><span>KENYA · BUILT FOR SCALE</span></div>
      </section>
      <section className="pillars" id="platform">
        <div className="section-heading"><span>THE FOUNDATION</span><h2>Campaign work,<br />under one roof.</h2></div>
        <div className="pillar-list">{pillars.map((item) => <article className="pillar" key={item.number}><span>{item.number}</span><div><h3>{item.title}</h3><p>{item.description}</p></div><span className="arrow">↗</span></article>)}</div>
      </section>
      <footer><span>© {new Date().getFullYear()} BAGOVI TECHNOLOGIES</span><span>TECHNICALLY SPEAKING. TACTICAL TECHNOLOGY.</span></footer>
    </main>
  );
}
