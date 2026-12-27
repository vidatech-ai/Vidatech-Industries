export default function Home() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: "\n  * { margin: 0; padding: 0; box-sizing: border-box; }\n\n  :root {\n    --bg: #020617;\n    --panel: rgba(15, 23, 42, 0.6);\n    --line: #1e293b;\n    --text: #ffffff;\n    --muted: #94a3b8;\n    --cyan: #00d9ff;\n    --green: #00e6a0;\n    --radius: 16px;\n  }\n\n  html { scroll-behavior: smooth; }\n\n  body {\n    font-family: \"Segoe UI\", system-ui, -apple-system, Roboto, \"Helvetica Neue\", Arial, sans-serif;\n    background: var(--bg);\n    color: var(--text);\n    line-height: 1.6;\n    overflow-x: hidden;\n    -webkit-font-smoothing: antialiased;\n  }\n\n  a { color: inherit; text-decoration: none; }\n\n  ::selection { background: rgba(0, 217, 255, 0.3); color: var(--cyan); }\n\n  .wrap {\n    max-width: 1180px;\n    margin: 0 auto;\n    padding: 0 20px;\n  }\n\n  /* ---------- NAV ---------- */\n  nav {\n    position: sticky;\n    top: 0;\n    z-index: 60;\n    background: rgba(2, 6, 23, 0.82);\n    backdrop-filter: blur(14px);\n    border-bottom: 1px solid rgba(30, 41, 59, 0.9);\n  }\n\n  .nav-inner {\n    display: flex;\n    align-items: center;\n    justify-content: space-between;\n    gap: 18px;\n    height: 70px;\n  }\n\n  .logo {\n    display: flex;\n    align-items: center;\n    gap: 10px;\n    font-size: 18px;\n    font-weight: 900;\n    letter-spacing: 0.04em;\n    white-space: nowrap;\n  }\n\n  .logo span { color: var(--cyan); }\n\n  .logo-dot {\n    width: 9px;\n    height: 9px;\n    border-radius: 50%;\n    background: var(--cyan);\n    box-shadow: 0 0 14px var(--cyan);\n    animation: pulse 2s infinite;\n  }\n\n  .nav-links {\n    display: flex;\n    align-items: center;\n    gap: 28px;\n    list-style: none;\n    font-size: 14px;\n    font-weight: 600;\n    color: var(--muted);\n  }\n\n  .nav-links a { transition: color 0.2s; }\n  .nav-links a:hover { color: var(--cyan); }\n\n  .nav-cta {\n    display: inline-flex;\n    align-items: center;\n    gap: 8px;\n    padding: 10px 18px;\n    border-radius: 10px;\n    font-size: 13px;\n    font-weight: 700;\n    color: #020617;\n    background: linear-gradient(135deg, var(--cyan), #0088ff);\n    box-shadow: 0 0 24px rgba(0, 217, 255, 0.35);\n    transition: transform 0.25s, box-shadow 0.25s;\n  }\n\n  .nav-cta:hover {\n    transform: translateY(-2px);\n    box-shadow: 0 0 38px rgba(0, 217, 255, 0.6);\n  }\n\n  @keyframes pulse {\n    0%, 100% { opacity: 1; }\n    50% { opacity: 0.35; }\n  }\n\n  /* ---------- HERO ---------- */\n  .hero {\n    position: relative;\n    min-height: 88vh;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    text-align: center;\n    padding: 84px 20px 72px;\n    overflow: hidden;\n  }\n\n  .hero::before {\n    content: \"\";\n    position: absolute;\n    inset: 0;\n    background:\n      radial-gradient(ellipse at 50% 0%, rgba(0, 217, 255, 0.22), transparent 55%),\n      radial-gradient(ellipse at 15% 85%, rgba(59, 130, 246, 0.16), transparent 50%),\n      radial-gradient(ellipse at 85% 75%, rgba(0, 230, 160, 0.12), transparent 50%);\n    pointer-events: none;\n  }\n\n  .hero::after {\n    content: \"\";\n    position: absolute;\n    inset: 0;\n    background-image:\n      linear-gradient(rgba(0, 217, 255, 0.06) 1px, transparent 1px),\n      linear-gradient(90deg, rgba(0, 217, 255, 0.06) 1px, transparent 1px);\n    background-size: 56px 56px;\n    mask-image: radial-gradient(ellipse at center, #000 10%, transparent 72%);\n    -webkit-mask-image: radial-gradient(ellipse at center, #000 10%, transparent 72%);\n    pointer-events: none;\n  }\n\n  .hero-content { position: relative; z-index: 2; max-width: 960px; }\n\n  .badge {\n    display: inline-flex;\n    align-items: center;\n    gap: 10px;\n    padding: 9px 18px;\n    border-radius: 999px;\n    background: rgba(0, 217, 255, 0.1);\n    border: 1px solid rgba(0, 217, 255, 0.32);\n    color: var(--cyan);\n    font-size: 12px;\n    font-weight: 700;\n    letter-spacing: 0.12em;\n    text-transform: uppercase;\n    margin-bottom: 28px;\n    box-shadow: 0 0 25px rgba(0, 217, 255, 0.16);\n  }\n\n  .badge i {\n    width: 8px; height: 8px;\n    border-radius: 50%;\n    background: var(--cyan);\n    box-shadow: 0 0 10px var(--cyan);\n    animation: pulse 1.8s infinite;\n  }\n\n  h1 {\n    font-size: clamp(2.4rem, 7vw, 5.2rem);\n    font-weight: 800;\n    letter-spacing: -0.02em;\n    line-height: 1.05;\n    margin-bottom: 24px;\n  }\n\n  .grad {\n    display: block;\n    background: linear-gradient(90deg, var(--cyan), #3b82f6, var(--green));\n    -webkit-background-clip: text;\n    background-clip: text;\n    color: transparent;\n    filter: drop-shadow(0 0 32px rgba(0, 217, 255, 0.35));\n  }\n\n  .lead {\n    max-width: 720px;\n    margin: 0 auto 38px;\n    font-size: clamp(1rem, 2vw, 1.2rem);\n    font-weight: 300;\n    color: #cbd5e1;\n  }\n\n  .lead strong { color: #fff; font-weight: 600; }\n\n  .actions {\n    display: flex;\n    flex-wrap: wrap;\n    justify-content: center;\n    gap: 16px;\n    margin-bottom: 56px;\n  }\n\n  .btn {\n    display: inline-flex;\n    align-items: center;\n    gap: 10px;\n    padding: 15px 30px;\n    border-radius: 12px;\n    font-size: 15px;\n    font-weight: 700;\n    cursor: pointer;\n    border: none;\n    font-family: inherit;\n    transition: transform 0.25s, box-shadow 0.25s, background 0.25s, border-color 0.25s;\n  }\n\n  .btn-solid {\n    color: #020617;\n    background: linear-gradient(135deg, var(--cyan), #0088ff);\n    box-shadow: 0 0 30px rgba(0, 217, 255, 0.4);\n  }\n\n  .btn-solid:hover {\n    transform: translateY(-3px);\n    box-shadow: 0 0 46px rgba(0, 217, 255, 0.7);\n  }\n\n  .btn-ghost {\n    color: #fff;\n    background: rgba(15, 23, 42, 0.8);\n    border: 1px solid #334155;\n    backdrop-filter: blur(12px);\n  }\n\n  .btn-ghost:hover {\n    border-color: rgba(0, 217, 255, 0.55);\n    transform: translateY(-3px);\n  }\n\n  .metrics {\n    display: grid;\n    grid-template-columns: repeat(4, 1fr);\n    gap: 14px;\n    max-width: 900px;\n    margin: 0 auto;\n    text-align: left;\n  }\n\n  .metric {\n    padding: 18px;\n    border-radius: var(--radius);\n    background: rgba(2, 6, 23, 0.62);\n    border: 1px solid rgba(30, 41, 59, 0.9);\n    backdrop-filter: blur(12px);\n    transition: border-color 0.3s, transform 0.3s;\n  }\n\n  .metric:hover {\n    border-color: rgba(0, 217, 255, 0.4);\n    transform: translateY(-3px);\n  }\n\n  .metric b {\n    display: block;\n    font-size: 1.7rem;\n    font-weight: 900;\n    color: var(--cyan);\n    line-height: 1.2;\n  }\n\n  .metric h4 { font-size: 13px; font-weight: 700; margin-top: 4px; }\n  .metric p { font-size: 11.5px; color: var(--muted); }\n\n  /* ---------- SECTIONS ---------- */\n  section.block {\n    padding: 96px 0;\n    position: relative;\n  }\n\n  .block.alt {\n    background: linear-gradient(180deg, #020617, #080e1a, #020617);\n  }\n\n  .head {\n    text-align: center;\n    max-width: 700px;\n    margin: 0 auto 56px;\n  }\n\n  .eyebrow {\n    font-size: 12px;\n    font-weight: 700;\n    letter-spacing: 0.2em;\n    text-transform: uppercase;\n    color: var(--cyan);\n    margin-bottom: 12px;\n  }\n\n  .head h2 {\n    font-size: clamp(1.7rem, 4vw, 2.9rem);\n    font-weight: 800;\n    letter-spacing: -0.02em;\n    margin-bottom: 14px;\n  }\n\n  .head p { color: var(--muted); font-size: 16px; }\n\n  .cards {\n    display: grid;\n    grid-template-columns: repeat(3, 1fr);\n    gap: 24px;\n  }\n\n  .card {\n    position: relative;\n    padding: 30px;\n    border-radius: 20px;\n    background: rgba(15, 23, 42, 0.5);\n    border: 1px solid var(--line);\n    backdrop-filter: blur(14px);\n    overflow: hidden;\n    transition: border-color 0.3s, transform 0.3s;\n  }\n\n  .card::before {\n    content: \"\";\n    position: absolute;\n    top: -60px; right: -60px;\n    width: 160px; height: 160px;\n    border-radius: 50%;\n    background: rgba(0, 217, 255, 0.07);\n    filter: blur(28px);\n    transition: background 0.3s;\n  }\n\n  .card:hover {\n    border-color: rgba(0, 217, 255, 0.5);\n    transform: translateY(-5px);\n  }\n\n  .card:hover::before { background: rgba(0, 217, 255, 0.14); }\n\n  .card-top {\n    display: flex;\n    align-items: center;\n    justify-content: space-between;\n    margin-bottom: 22px;\n    gap: 12px;\n  }\n\n  .icon {\n    width: 52px; height: 52px;\n    flex: none;\n    border-radius: 14px;\n    display: grid;\n    place-items: center;\n    background: rgba(0, 217, 255, 0.1);\n    border: 1px solid rgba(0, 217, 255, 0.3);\n    color: var(--cyan);\n    transition: transform 0.3s;\n  }\n\n  .card:hover .icon { transform: scale(1.08); }\n  .icon svg { width: 24px; height: 24px; }\n\n  .chip {\n    padding: 5px 12px;\n    border-radius: 999px;\n    font-size: 11px;\n    font-weight: 700;\n    background: #1e293b;\n    color: #cbd5e1;\n    border: 1px solid #334155;\n    white-space: nowrap;\n  }\n\n  .card h3 {\n    font-size: 19px;\n    font-weight: 700;\n    margin-bottom: 10px;\n    transition: color 0.3s;\n  }\n\n  .card:hover h3 { color: var(--cyan); }\n\n  .card p {\n    font-size: 14px;\n    color: var(--muted);\n    margin-bottom: 20px;\n  }\n\n  .more {\n    display: inline-flex;\n    align-items: center;\n    gap: 8px;\n    font-size: 13px;\n    font-weight: 700;\n    color: var(--cyan);\n    transition: gap 0.25s;\n  }\n\n  .more:hover { gap: 14px; }\n\n  /* ---------- PRECISION / TERMINAL ---------- */\n  .split {\n    display: grid;\n    grid-template-columns: 1fr 1fr;\n    gap: 52px;\n    align-items: center;\n  }\n\n  .green-tag {\n    display: inline-flex;\n    align-items: center;\n    gap: 8px;\n    padding: 7px 14px;\n    border-radius: 10px;\n    background: rgba(0, 230, 160, 0.1);\n    border: 1px solid rgba(0, 230, 160, 0.3);\n    color: var(--green);\n    font-size: 11px;\n    font-weight: 700;\n    letter-spacing: 0.12em;\n    text-transform: uppercase;\n    margin-bottom: 18px;\n  }\n\n  .split h2 {\n    font-size: clamp(1.6rem, 3.4vw, 2.3rem);\n    font-weight: 800;\n    letter-spacing: -0.02em;\n    margin-bottom: 20px;\n    line-height: 1.2;\n  }\n\n  .split > div > p {\n    color: #cbd5e1;\n    font-size: 15.5px;\n    margin-bottom: 28px;\n  }\n\n  .checks { list-style: none; display: grid; gap: 16px; }\n\n  .checks li {\n    display: flex;\n    align-items: flex-start;\n    gap: 12px;\n    font-size: 15px;\n    font-weight: 500;\n    color: #e2e8f0;\n  }\n\n  .checks svg { width: 20px; height: 20px; flex: none; color: var(--green); margin-top: 2px; }\n\n  .terminal {\n    position: relative;\n    padding: 28px;\n    border-radius: 24px;\n    background: rgba(15, 23, 42, 0.8);\n    border: 1px solid var(--line);\n    box-shadow: 0 24px 60px rgba(0, 0, 0, 0.5);\n    overflow: hidden;\n  }\n\n  .terminal::before {\n    content: \"\";\n    position: absolute;\n    top: -90px; right: -90px;\n    width: 220px; height: 220px;\n    border-radius: 50%;\n    background: rgba(0, 217, 255, 0.1);\n    filter: blur(40px);\n  }\n\n  .term-head {\n    display: flex;\n    align-items: center;\n    justify-content: space-between;\n    gap: 12px;\n    padding-bottom: 18px;\n    margin-bottom: 20px;\n    border-bottom: 1px solid var(--line);\n    position: relative;\n  }\n\n  .term-title {\n    display: flex;\n    align-items: center;\n    gap: 10px;\n    font-family: Consolas, \"Courier New\", monospace;\n    font-size: 13px;\n    font-weight: 700;\n  }\n\n  .term-title svg { width: 20px; height: 20px; color: var(--cyan); }\n\n  .live {\n    display: flex;\n    align-items: center;\n    gap: 8px;\n    font-family: Consolas, \"Courier New\", monospace;\n    font-size: 11px;\n    font-weight: 700;\n    color: var(--green);\n  }\n\n  .live i {\n    width: 8px; height: 8px;\n    border-radius: 50%;\n    background: var(--green);\n    animation: pulse 1.6s infinite;\n  }\n\n  .term-body {\n    position: relative;\n    font-family: Consolas, \"Courier New\", monospace;\n    font-size: 13px;\n    color: #cbd5e1;\n    background: #020617;\n    border: 1px solid var(--line);\n    border-radius: 14px;\n    padding: 20px;\n    display: grid;\n    gap: 12px;\n  }\n\n  .term-body .cmd { color: var(--cyan); }\n  .term-body .ok { color: var(--green); }\n\n  .term-foot {\n    position: relative;\n    display: flex;\n    align-items: center;\n    justify-content: space-between;\n    gap: 12px;\n    margin-top: 20px;\n    font-size: 12px;\n    color: var(--muted);\n  }\n\n  .term-foot a { color: var(--cyan); font-weight: 700; }\n  .term-foot a:hover { text-decoration: underline; }\n\n  /* ---------- CTA STRIP ---------- */\n  .cta {\n    text-align: center;\n    padding: 78px 20px;\n    border-top: 1px solid var(--line);\n    border-bottom: 1px solid var(--line);\n    background: radial-gradient(ellipse at 50% 50%, rgba(0, 217, 255, 0.09), transparent 65%);\n  }\n\n  .cta h2 {\n    font-size: clamp(1.6rem, 3.6vw, 2.4rem);\n    font-weight: 800;\n    letter-spacing: -0.02em;\n    margin-bottom: 14px;\n  }\n\n  .cta p {\n    color: var(--muted);\n    max-width: 560px;\n    margin: 0 auto 30px;\n  }\n\n  /* ---------- FOOTER ---------- */\n  footer {\n    padding: 46px 0;\n    background: #020617;\n  }\n\n  .foot-inner {\n    display: flex;\n    flex-wrap: wrap;\n    align-items: center;\n    justify-content: space-between;\n    gap: 24px;\n  }\n\n  .foot-brand {\n    font-size: 19px;\n    font-weight: 900;\n    letter-spacing: -0.01em;\n  }\n\n  .foot-brand span { color: var(--cyan); }\n\n  .foot-brand small {\n    display: block;\n    font-size: 11.5px;\n    font-weight: 400;\n    color: var(--muted);\n    letter-spacing: 0;\n    margin-top: 4px;\n  }\n\n  .foot-links {\n    display: flex;\n    flex-wrap: wrap;\n    gap: 22px;\n    font-size: 13.5px;\n    color: var(--muted);\n  }\n\n  .foot-links a:hover { color: var(--cyan); }\n\n  /* ---------- RESPONSIVE ---------- */\n  @media (max-width: 980px) {\n    .cards { grid-template-columns: 1fr; }\n    .split { grid-template-columns: 1fr; gap: 36px; }\n    .metrics { grid-template-columns: repeat(2, 1fr); }\n  }\n\n  @media (max-width: 760px) {\n    .nav-links { display: none; }\n    .hero { min-height: auto; padding: 64px 20px 56px; }\n    section.block { padding: 66px 0; }\n    .metric b { font-size: 1.4rem; }\n    .term-body { font-size: 11.5px; }\n  }\n\n  @media (max-width: 420px) {\n    .metrics { grid-template-columns: 1fr; }\n    .btn { width: 100%; justify-content: center; }\n    .foot-inner { justify-content: center; text-align: center; }\n  }\n\n  @media (prefers-reduced-motion: reduce) {\n    * { animation: none !important; transition: none !important; }\n  }\n" }} />


<nav>
  <div className="wrap nav-inner">
    <a href="#top" className="logo">
      <i className="logo-dot"></i>
      VIDA<span>TECH</span>
    </a>
    <ul className="nav-links">
      <li><a href="#capabilities">Capabilities</a></li>
      <li><a href="#architecture">Architecture</a></li>
      <li><a href="#vault">Vault</a></li>
      <li><a href="#contact">Contact</a></li>
    </ul>
    <a href="#vault" className="nav-cta">Enter Vault</a>
  </div>
</nav>

<header className="hero" id="top">
  <div className="absolute inset-0 z-0">
    <div className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105 filter brightness-75 contrast-125" style={{ backgroundImage: "url('/nexus-bg.png')" }} />
  </div>
  <div className="hero-content">
    <div className="badge"><i></i> Vidatech Global Network Nexus &bull; Active</div>

    <h1>
      ENGINEERING THE
      <span className="grad">DIGITAL FUTURE</span>
    </h1>

    <p className="lead">
      Welcome to <strong>Vidatech Industries</strong>. We build impenetrable software
      infrastructure, enterprise-grade cloud systems and elite autonomous digital
      solutions for Kenya and the world.
    </p>

    <div className="actions">
      <a href="#vault" className="btn btn-solid">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="20" height="20"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
        Enter Secure Vault
      </a>
      <a href="#capabilities" className="btn btn-ghost">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="20" height="20"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 2v2M15 2v2M9 20v2M15 20v2M2 9h2M2 15h2M20 9h2M20 15h2"/></svg>
        Explore Architecture
      </a>
    </div>

    <div className="metrics">
      <div className="metric">
        <b>100%</b>
        <h4>Core Security</h4>
        <p>Encrypted &amp; Isolated</p>
      </div>
      <div className="metric">
        <b>99.9%</b>
        <h4>Network Uptime</h4>
        <p>Autonomous Watchdog</p>
      </div>
      <div className="metric">
        <b>Modular</b>
        <h4>Architecture</h4>
        <p>Next.js &amp; TypeScript</p>
      </div>
      <div className="metric">
        <b>24/7</b>
        <h4>Global Reach</h4>
        <p>Active Operations</p>
      </div>
    </div>
  </div>
</header>

<section className="block alt" id="capabilities">
  <div className="wrap">
    <div className="head">
      <p className="eyebrow">Next-Gen Ecosystem</p>
      <h2>POWERED BY ELITE TECHNOLOGY</h2>
      <p>Engineered from the ground up for absolute performance, multi-tenancy and unbreakable reliability.</p>
    </div>

    <div className="cards">
      <article className="card">
        <div className="card-top">
          <div className="icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="3" width="20" height="8" rx="2"/><rect x="2" y="13" width="20" height="8" rx="2"/><path d="M6 7h.01M6 17h.01"/></svg>
          </div>
          <span className="chip">Cloud &amp; Network</span>
        </div>
        <h3>Autonomous Cloud Infrastructure</h3>
        <p>Real-time router diagnostics, automated watchdog daemons and zero-downtime server deployments.</p>
        <a href="#architecture" className="more">Learn more &rarr;</a>
      </article>

      <article className="card">
        <div className="card-top">
          <div className="icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m8 6-6 6 6 6M16 6l6 6-6 6M14 4l-4 16"/></svg>
          </div>
          <span className="chip">Development</span>
        </div>
        <h3>Full-Stack Software Engineering</h3>
        <p>Custom web apps, school management systems and high-speed POS applications built with React and Node.</p>
        <a href="#architecture" className="more">Learn more &rarr;</a>
      </article>

      <article className="card">
        <div className="card-top">
          <div className="icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
          </div>
          <span className="chip">Enterprise Security</span>
        </div>
        <h3>Impenetrable Security Systems</h3>
        <p>Strict Role-Based Access Control, secure credential vaulting and isolated multi-tenant data storage.</p>
        <a href="#architecture" className="more">Learn more &rarr;</a>
      </article>
    </div>
  </div>
</section>

<section className="block" id="architecture">
  <div className="wrap split">
    <div>
      <div className="green-tag">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="14" height="14"><path d="m12 3 1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z"/></svg>
        Production Ready
      </div>

      <h2>Built for Absolute Precision and Zero Failures.</h2>

      <p>
        Vidatech Industries delivers robust enterprise solutions designed to streamline
        operations across institutions, networks and commercial ventures with
        lightning-fast response times.
      </p>

      <ul className="checks">
        <li>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="m8 12 3 3 5-6"/></svg>
          Advanced Multi-Tenant Architecture &amp; RBAC
        </li>
        <li>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="m8 12 3 3 5-6"/></svg>
          Automated Network Watchdog &amp; Keepalive Daemons
        </li>
        <li>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="m8 12 3 3 5-6"/></svg>
          Instant AJAX UI Responses &amp; Real-Time Sync
        </li>
      </ul>
    </div>

    <div className="terminal">
      <div className="term-head">
        <div className="term-title">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m4 17 6-6-6-6M12 19h8"/></svg>
          vidatech-core-system
        </div>
        <div className="live"><i></i> ONLINE</div>
      </div>

      <div className="term-body">
        <div className="cmd">&gt; Initializing Vidatech Nexus Cluster...</div>
        <div>[OK] Secure Auth &amp; RBAC modules loaded.</div>
        <div>[OK] Router Watchdog daemon active.</div>
        <div>[OK] Database synchronization connected.</div>
        <div className="ok">&gt; System ready for enterprise deployment.</div>
      </div>

      <div className="term-foot">
        <span>Maintained by Vidatech AI</span>
        <a href="#contact">Contact Operations</a>
      </div>
    </div>
  </div>
</section>

<section className="cta" id="vault">
  <div className="wrap">
    <h2>Ready to Secure Your Infrastructure?</h2>
    <p>The Vidatech Vault is a restricted area for approved operators only.</p>
    <a href="#contact" className="btn btn-solid">Request Access</a>
  </div>
</section>

<footer id="contact">
  <div className="wrap foot-inner">
    <div className="foot-brand">
      VIDA<span>TECH</span> INDUSTRIES
      <small>&copy; <span id="year">{new Date().getFullYear()}</span> Vidatech Industries. Engineered for excellence.</small>
    </div>
    <div className="foot-links">
      <a href="#top">Home</a>
      <a href="#capabilities">Services</a>
      <a href="#architecture">About</a>
      <a href="#vault">Vault</a>
      <a href="#contact">Contact</a>
    </div>
  </div>
</footer>



    </>
  );
}
