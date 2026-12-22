import LottiePixel from "../components/LottiePixel";
import Reveal from "../components/Reveal";

const NAV = [
  { label: "Buddies", href: "#buddies" },
  { label: "Agentic Skills", href: "#agentic-skills" },
  { label: "Library", href: "#library" },
  { label: "Community", href: "#community" },
];

function Handles() {
  return (
    <>
      <i className="h tl" /><i className="h tc" /><i className="h tr" />
      <i className="h ml" /><i className="h mr" />
      <i className="h bl" /><i className="h bc" /><i className="h br" />
    </>
  );
}

function BlueX() {
  return (
    <svg className="blue-x" viewBox="0 0 420 420" aria-hidden="true">
      <defs>
        <linearGradient id="bx1" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#9fdcff" /><stop offset=".35" stopColor="#1e9bff" />
          <stop offset=".7" stopColor="#0066e8" /><stop offset="1" stopColor="#003bb8" />
        </linearGradient>
        <linearGradient id="bx2" x1="1" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#c9f1ff" /><stop offset=".4" stopColor="#38b6ff" />
          <stop offset="1" stopColor="#0057d9" />
        </linearGradient>
        <radialGradient id="bxg" cx=".35" cy=".3" r=".8">
          <stop offset="0" stopColor="#fff" stopOpacity=".95" />
          <stop offset=".45" stopColor="#fff" stopOpacity=".15" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <g transform="rotate(45 210 210)">
        <rect x="150" y="18" width="120" height="384" rx="60" fill="url(#bx1)" />
        <rect x="18" y="150" width="384" height="120" rx="60" fill="url(#bx2)" opacity=".96" />
        <rect x="150" y="18" width="120" height="384" rx="60" fill="url(#bxg)" />
        <rect x="18" y="150" width="384" height="120" rx="60" fill="url(#bxg)" />
        <ellipse cx="185" cy="95" rx="20" ry="58" fill="#fff" opacity=".75" transform="rotate(-8 185 95)" />
        <ellipse cx="105" cy="185" rx="52" ry="16" fill="#fff" opacity=".65" transform="rotate(-6 105 185)" />
        <ellipse cx="320" cy="240" rx="44" ry="13" fill="#dff6ff" opacity=".8" transform="rotate(-4 320 240)" />
      </g>
    </svg>
  );
}

function Star() {
  return (
    <svg className="star" viewBox="0 0 200 200" aria-hidden="true">
      <defs>
        <radialGradient id="st" cx=".42" cy=".4" r=".85">
          <stop offset="0" stopColor="#ffb03a" /><stop offset=".45" stopColor="#ff5a00" />
          <stop offset="1" stopColor="#d81e00" />
        </radialGradient>
      </defs>
      <path d="M100 2 L122 72 L196 58 L140 104 L176 172 L104 132 L52 188 L62 112 L2 82 L76 74 Z" fill="url(#st)" />
      <ellipse cx="88" cy="72" rx="14" ry="30" fill="#fff" opacity=".55" transform="rotate(-18 88 72)" />
    </svg>
  );
}

function Comma({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="0 0 120 160" aria-hidden="true">
      <path d="M18 8 H102 V74 C102 122 72 148 28 156 L22 118 C48 112 60 98 60 74 H18 Z" fill="#0a0a12" />
    </svg>
  );
}

const SECTIONS = [
  { id: "buddies", no: "01", title: "BUDDIES", tag: "design tools", color: "yellow",
    text: "Extensions, files and libraries for Figma, Adobe and beyond — the tools designers actually reach for, in one place." },
  { id: "agentic-skills", no: "02", title: "AGENTIC SKILLS", tag: "agents that design", color: "blue",
    text: "Defined agents that generate designs using Pixel Culture assets and libraries — your taste, automated." },
  { id: "library", no: "03", title: "LIBRARY", tag: "assets + rules", color: "black",
    text: "Designs, content, assets and rules to hand to your AI agents. A living library, always updating." },
  { id: "community", no: "04", title: "COMMUNITY", tag: "connect + create", color: "orange",
    text: "Doubt-clearing sessions, feedback and connection with designers building the same future." },
];

export default function Home() {
  return (
    <main>
      <section className="hero">
        <header className="nav">
          <a className="logo" href="#">PIXEL&nbsp;CULTURE<sup>®</sup></a>
          <nav>{NAV.map((n) => <a key={n.href} href={n.href}>{n.label}</a>)}</nav>
          <a className="nav-cta" href="#community">Join →</a>
        </header>

        <span className="corner c01">01</span>
        <span className="corner c02">02</span>
        <span className="top-word">TEMPLATE&nbsp;·&nbsp;TOOLS&nbsp;·&nbsp;AGENTS</span>
        <span className="side-word">COPYRIGHT PIXEL CULTURE. ALL RIGHTS RESERVED.</span>

        <Comma className="comma comma-a" />
        <span className="sphere s-big" /><span className="sphere s-mid" /><span className="sphere s-small" />

        <div className="design-box">
          <Handles />
          <h1>DESIGN</h1>
        </div>
        <p className="label label-tools">design tools</p>

        <BlueX />
        <Star />
        <span className="plus-box" aria-hidden="true">+</span>

        <aside className="info-panel">
          <Handles />
          <p className="info-head">P I X E L&nbsp;&nbsp;C U L T U R E</p>
          <p><strong>buddies</strong><span>tools + extensions</span></p>
          <p><strong>agentic skills</strong><span>agents that design</span></p>
          <p><strong>library</strong><span>assets, rules, designs</span></p>
          <p><strong>community</strong><span>connect + create</span></p>
          <p className="info-small">
            A design ecosystem for the agent era. Tools to make, agents to generate,
            a library to prompt from, and a community to grow with.
          </p>
        </aside>

        <div className="creative-box">
          <Handles />
          <p>CREATIVE?<br />EDIT PIXEL<br />THINKING!</p>
          <div className="pills">
            <a href="#buddies">BUDDIES</a><a href="#agentic-skills">AGENTS&nbsp;→</a>
          </div>
        </div>

        <svg className="cursor" viewBox="0 0 60 80" aria-hidden="true">
          <path d="M6 4 L54 44 L30 48 L40 74 L26 80 L16 54 L6 68 Z" fill="#0a0a12" />
        </svg>

        <LottiePixel />
        <p className="label label-template">template design</p>
        <div className="comma-box"><Handles /><Comma className="comma comma-b" /></div>

        <div className="hero-foot">
          <p className="foot-line">THE CULTURE<br />IS TRYING TO CREATE</p>
          <div className="circles" aria-hidden="true">
            <span className="circ yellow">✦</span><span className="circ blue">✳</span><span className="circ black">✎</span>
          </div>
          <p className="foot-small">
            Pixel Culture is a design-first ecosystem: buddies tools, agentic skills,
            a living asset library and a community — built for designers working with AI.
          </p>
          <span className="barcode" aria-hidden="true" />
        </div>
      </section>

      <div className="marquee" aria-hidden="true">
        <div>BUDDIES ✦ AGENTIC SKILLS ✦ LIBRARY ✦ COMMUNITY ✦ DESIGN ✦ BUDDIES ✦ AGENTIC SKILLS ✦ LIBRARY ✦ COMMUNITY ✦ DESIGN ✦&nbsp;</div>
      </div>

      <section className="previews">
        {SECTIONS.map((s, i) => (
          <Reveal key={s.id} delay={i * 0.08}>
          <article id={s.id} className={`card ${s.color}`}>
            <span className="card-no">{s.no}</span>
            <p className="card-tag">{s.tag}</p>
            <h2>{s.title}</h2>
            <p className="card-text">{s.text}</p>
            <span className="card-link">Explore →</span>
            <Handles />
          </article>
          </Reveal>
        ))}
      </section>

      <footer className="footer">
        <p className="footer-logo">PIXEL CULTURE<sup>®</sup></p>
        <nav>{NAV.map((n) => <a key={n.href} href={n.href}>{n.label}</a>)}</nav>
        <p>© 2026 Pixel Culture. Design tools · Agents · Library · Community.</p>
      </footer>
    </main>
  );
}
