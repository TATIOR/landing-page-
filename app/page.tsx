"use client";

import { useEffect, useState } from "react";

type Offer = {
  name: string;
  price: string;
  description: string;
  features: string[];
  cta: string;
  href: string;
  featured: boolean;
};

type Certificate = {
  title: string;
  url: string;
};

type Config = {
  heroTitle: string;
  heroAccent: string;
  heroCopy: string;
  audience: string;
  experience: string;
  discordUrl: string;
  certificates: Certificate[];
  offers: Offer[];
};

const defaults: Config = {
  heroTitle: "Stop chasing trades.",
  heroAccent: "Build a trading process.",
  heroCopy:
    "Learn market structure, liquidity, risk management and trading psychology through a structured approach designed to help you execute with discipline.",
  audience: "14K+",
  experience: "3+",
  discordUrl: "https://discord.gg/neGYW7UTC",
  certificates: [],
  offers: [
    {
      name: "Free Trading Book",
      price: "$0",
      description: "A free practical guide to building a structured trading process, understanding risk and avoiding common execution mistakes.",
      features: ["Free digital book download", "Market structure foundations", "Risk management principles", "Trading psychology essentials"],
      cta: "Download the Free Book",
      href: "#",
      featured: false,
    },
    {
      name: "TATIOR FX Video Academy",
      price: "$147",
      description: "One-time payment for lifetime access to the complete TATIOR FX video course library.",
      features: ["Lifetime access to Academy courses", "Market structure & liquidity", "Entries and execution framework", "Risk management system", "Trading psychology and journaling"],
      cta: "Get Lifetime Academy Access",
      href: "#",
      featured: true,
    },
    {
      name: "Annual Mentorship & Trading Room",
      price: "$497 / year",
      description: "A complete 12-month mentorship membership. The $147 Video Academy is included in this annual price.",
      features: ["Everything in the $147 Video Academy", "12 months of private Trading Room access", "Mentorship and educational guidance", "Market analysis and trade breakdowns", "Live educational sessions", "Community discussion and accountability"],
      cta: "Join Annual Mentorship",
      href: "#",
      featured: false,
    },
  ],
};

const faqs = [
  [
    "Is this for beginners?",
    "Yes. The material is designed to give beginners a structured foundation while remaining useful for experienced traders who want to improve their process.",
  ],
  [
    "Do I need to buy all three offers?",
    "No. The free book, lifetime Academy and annual mentorship are separate choices. The $497 annual membership already includes the $147 Video Academy.",
  ],
  [
    "What is included in the $497 annual membership?",
    "It includes lifetime access to the $147 Video Academy plus 12 months of private Trading Room access, mentorship, market analysis and educational sessions.",
  ],
  [
    "Where do I receive my product?",
    "Checkout and product delivery are handled through Whop.",
  ],
  [
    "Does this guarantee trading profits?",
    "No. Trading involves substantial risk. The academy focuses on education, process, risk management and disciplined execution.",
  ],
];

export default function Home() {
  const [cfg, setCfg] = useState<Config>(defaults);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    fetch("/api/site-config", { cache: "no-store" })
      .then((response) => response.json())
      .then((data) => {
        if (data && typeof data === "object") {
          setCfg({ ...defaults, ...data });
        }
      })
      .catch(() => {});
  }, []);

  return (
    <main>
      <nav className="nav container">
        <a className="brand" href="/">
          <span className="brand-mark">ITA</span>
          <span>Institutional Trading Academy</span>
        </a>

        <div className="nav-actions">
          <a className="nav-link" href="/about">Who I Am</a>
          <a className="nav-link" href="/register">Create Account</a>
          <a className="nav-link" href="#offers">Programs</a>
          <a className="button telegram-button" href={cfg.discordUrl} target="_blank" rel="noreferrer">
            Join Our Discord
          </a>
          <button className="mobile-menu-button" type="button" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>
            <span /><span /><span />
          </button>
        </div>

        {menuOpen && (
          <div className="mobile-menu">
            <a href="/about" onClick={() => setMenuOpen(false)}>Who I Am</a>
            <a href="/register" onClick={() => setMenuOpen(false)}>Create Account</a>
            <a href="#offers" onClick={() => setMenuOpen(false)}>Programs</a>
            <a className="mobile-telegram" href={cfg.discordUrl} target="_blank" rel="noreferrer" onClick={() => setMenuOpen(false)}>
              Join Our Discord
            </a>
          </div>
        )}
      </nav>

      <section className="hero container">
        <div className="eyebrow">INSTITUTIONAL TRADING ACADEMY</div>
        <h1>{cfg.heroTitle}<br /><span>{cfg.heroAccent}</span></h1>
        <p className="hero-copy">{cfg.heroCopy}</p>
        <div className="hero-actions">
          <a className="button primary" href="#offers">Explore the Programs</a>
          <a className="button ghost" href="#method">See the Method</a>
        </div>
        <div className="proof">
          <div><strong>{cfg.audience}</strong><span>social audience</span></div>
          <div><strong>{cfg.experience}</strong><span>years trading experience</span></div>
          <div><strong>100%</strong><span>focus on process</span></div>
        </div>
      </section>

      <section className="section" id="about">
        <div className="container two-col">
          <div><div className="eyebrow">WHO I AM</div><h2>Trader since 2022. Funded since 2023.</h2></div>
          <div>
            <p className="hero-copy">I started my trading journey in 2022, studying price action, market structure and the psychology behind execution. In 2023, I began trading funded accounts and have gone through multiple prop-firm programs and evaluations.</p>
            <p className="hero-copy">Over time, the focus became less about finding another strategy and more about building a repeatable process: controlled risk, patience, journaling and disciplined execution. Institutional Trading Academy was created from that journey to help other traders develop the same foundation.</p>
            <a className="button ghost" href="/about">Read My Full Story</a>
          </div>
        </div>
      </section>

      <section className="section muted" id="method">
        <div className="container two-col">
          <div><div className="eyebrow">THE REAL PROBLEM</div><h2>Most traders don&apos;t need another random strategy.</h2></div>
          <div className="problem-list">
            {["Overtrading after a loss","Risking too much on one idea","Changing strategies every week","Chasing payouts instead of process","Trading without a repeatable plan"].map((item) => (
              <div className="problem" key={item}><span>×</span>{item}</div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="eyebrow">THE FRAMEWORK</div><h2>A system built around six pillars.</h2>
          <div className="pillars">
            {["Market Structure","Liquidity & Price Action","Entries & Execution","Risk Management","Trading Psychology","Journaling & Review"].map((item, index) => (
              <div className="pillar" key={item}><span>{String(index + 1).padStart(2, "0")}</span><h3>{item}</h3><p>Understand the principle, define the rules and execute consistently.</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="section muted" id="offers">
        <div className="container">
          <div className="eyebrow">LEARN • EXECUTE • IMPROVE</div><h2>Build your trading knowledge. Get support when you need it.</h2>
          <div className="offers">
            {cfg.offers.map((offer) => (
              <article className={offer.featured ? "offer featured" : "offer"} key={offer.name}>
                {offer.featured && <div className="badge">MOST POPULAR</div>}
                <div className="offer-name">{offer.name}</div><div className="price">{offer.price}</div><p>{offer.description}</p>
                <ul>{offer.features.map((feature) => <li key={feature}>✓ {feature}</li>)}</ul>
                <a className={offer.featured ? "button primary full" : "button ghost full"} href={offer.href}>{offer.cta}</a>
              </article>
            ))}
          </div>
          <p className="checkout-note">All purchases are securely processed through Whop. Product links can be managed from the Admin panel.</p>
        </div>
      </section>

      <section className="section">
        <div className="container cta">
          <div className="eyebrow">YOUR NEXT MOVE</div><h2>Build the process before you chase the result.</h2>
          <p>Download the free trading book, get lifetime Academy access, or join the complete annual mentorship.</p>
          <a className="button primary" href="#offers">View Programs</a>
        </div>
      </section>

      <section className="section muted">
        <div className="container faq">
          <div className="eyebrow">FAQ</div><h2>Questions before you start.</h2>
          {faqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}
        </div>
      </section>

      <footer className="footer container">
        <span>© {new Date().getFullYear()} Institutional Trading Academy</span><span>Education • Process • Discipline</span>
      </footer>
    </main>
  );
}
