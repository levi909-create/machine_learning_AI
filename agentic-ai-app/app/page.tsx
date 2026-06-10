import Roadmap from "./components/Roadmap";
import { projects, resources, principles } from "./data/curriculum";

export default function Home() {
  return (
    <>
      {/* Nav */}
      <nav className="nav">
        <div className="container nav-inner">
          <div className="nav-logo">
            <span className="nav-dot" />
            Learn Agentic AI
          </div>
          <div className="nav-links">
            <a href="#roadmap">Roadmap</a>
            <a href="#principles">Principles</a>
            <a href="#projects">Projects</a>
            <a href="#resources">Resources</a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <header className="hero">
        <div className="container">
          <span className="badge">A hands-on roadmap · updated for 2026</span>
          <h1>
            Learn to build <span className="grad">Agentic AI</span>
            <br />
            from foundations to production
          </h1>
          <p>
            Agentic AI isn&apos;t a chatbot — it&apos;s an LLM given a goal,
            tools, and a loop to act on its own. This is an opinionated path
            from your first agent loop to systems you&apos;d actually trust in
            production. Check off modules as you go.
          </p>
          <div className="cta-row">
            <a href="#roadmap" className="btn btn-primary">
              Start the roadmap →
            </a>
            <a href="#projects" className="btn btn-ghost">
              See build projects
            </a>
          </div>

          <div className="stats">
            <div className="stat">
              <div className="num">5</div>
              <div className="lbl">progressive modules</div>
            </div>
            <div className="stat">
              <div className="num">~50h</div>
              <div className="lbl">to working agents</div>
            </div>
            <div className="stat">
              <div className="num">4</div>
              <div className="lbl">portfolio projects</div>
            </div>
          </div>
        </div>
      </header>

      {/* Roadmap */}
      <section id="roadmap">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">The curriculum</span>
            <h2>Your learning roadmap</h2>
            <p>
              Five modules, each building on the last. Click a module to expand
              its lessons, and tick the box when you&apos;ve got it — your
              progress is saved in your browser.
            </p>
          </div>
          <Roadmap />
        </div>
      </section>

      {/* Principles */}
      <section id="principles" style={{ background: "var(--bg-soft)" }}>
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Hard-won lessons</span>
            <h2>Five principles that keep you out of trouble</h2>
            <p>
              The mistakes that trip up beginners are predictable. Internalize
              these and you&apos;ll skip most of them.
            </p>
          </div>
          {principles.map((p, i) => (
            <div className="principle" key={p.title}>
              <div className="principle-num">{i + 1}</div>
              <div>
                <h3>{p.title}</h3>
                <p>{p.body}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section id="projects">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Learn by building</span>
            <h2>Projects to prove you&apos;ve got it</h2>
            <p>
              Reading about agents teaches you nothing. Build these in order —
              each one forces a concept you can&apos;t fake.
            </p>
          </div>
          <div className="grid">
            {projects.map((p) => (
              <div className="card" key={p.title}>
                <span className="tag">{p.level}</span>
                <h3>{p.title}</h3>
                <p>{p.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Resources */}
      <section id="resources" style={{ background: "var(--bg-soft)" }}>
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Go deeper</span>
            <h2>Curated resources</h2>
            <p>
              A short, high-signal list. Quality over quantity — these are the
              ones worth your time.
            </p>
          </div>
          {resources.map((r) => (
            <a
              className="resource"
              key={r.title}
              href={r.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              <div className="resource-main">
                <h3>{r.title}</h3>
                <p>{r.note}</p>
              </div>
              <span className="resource-type">{r.type}</span>
            </a>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <p>
            Built with Next.js · deployed on Vercel · an interactive guide to
            learning agentic AI.
          </p>
          <p style={{ marginTop: 8 }}>
            Start small, write the loop yourself, and{" "}
            <a href="#roadmap">measure everything</a>.
          </p>
        </div>
      </footer>
    </>
  );
}
