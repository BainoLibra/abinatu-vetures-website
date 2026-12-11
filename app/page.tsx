import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  BriefcaseBusiness,
  ChartNoAxesCombined,
  Check,
  Clock3,
  HandCoins,
  Handshake,
  LockKeyhole,
  ShieldCheck
} from "lucide-react";

const services = [
  {
    icon: HandCoins,
    title: "Quick & reliable loans",
    description: "Practical loan options designed around your needs and circumstances."
  },
  {
    icon: BriefcaseBusiness,
    title: "Debt recovery",
    description: "Professional support to help businesses recover outstanding debts."
  },
  {
    icon: ChartNoAxesCombined,
    title: "Financial consulting",
    description: "Clear guidance to help you make informed financial decisions."
  },
  {
    icon: Clock3,
    title: "Flexible repayment plans",
    description: "Repayment options with room to work for your situation."
  }
];

const values = [
  { icon: ShieldCheck, title: "Confidential", text: "Your information is handled with care." },
  { icon: BadgeCheck, title: "Professional", text: "Respectful support at every step." },
  { icon: Handshake, title: "Fair solutions", text: "A thoughtful approach to lasting results." }
];

function Brand() {
  return (
    <a className="brand" href="#home" aria-label="Abinatu Ventures home">
      <span className="brand-logo">
        <img
          src="https://res.cloudinary.com/pjcwzufk/image/upload/f_auto,q_auto/WhatsApp_Image_2026-12-07_at_12.11.46_AM"
          alt=""
        />
      </span>
      <span className="brand-copy">
        <strong>ABINATU</strong>
        <small>VENTURES</small>
      </span>
    </a>
  );
}

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <div className="header-inner">
          <Brand />
          <nav className="main-nav" aria-label="Main navigation">
            <a href="#services">Our services</a>
            <a href="#about">Why Abinatu</a>
          </nav>
          <a className="header-cta" href="#contact">
            Let&apos;s talk <ArrowUpRight size={16} />
          </a>
        </div>
      </header>

      <section className="hero" id="home">
        <div className="hero-inner">
          <div className="hero-copy">
            <div className="eyebrow"><span /> Your financial partner</div>
            <h1>Fair solutions.<br /><span>Lasting results.</span></h1>
            <p className="hero-description">
              From flexible loans to professional debt recovery, Abinatu Ventures
              helps people and businesses move forward with confidence.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#services">Explore our services <ArrowRight size={17} /></a>
              <a className="button button-secondary" href="#about">Get to know us</a>
            </div>
            <div className="hero-assurance">
              <span className="assurance-icon"><LockKeyhole size={15} /></span>
              <span><strong>Confidential &amp; professional</strong><small>Support you can feel good about</small></span>
            </div>
          </div>

          <div className="hero-visual">
            <div className="visual-orbit orbit-one" />
            <div className="visual-orbit orbit-two" />
            <div className="flyer-frame">
              <img
                src="https://res.cloudinary.com/pjcwzufk/image/upload/v1796954431/WhatsApp_Image_2026-12-07_at_12.11.47_AM3.jpg"
                alt="Abinatu Ventures services: loans, debt recovery, financial consulting and flexible repayment plans"
              />
            </div>
            <div className="visual-note">
              <span className="note-icon"><Check size={16} /></span>
              <span><strong>Here for your next step</strong><small>Solutions shaped around you</small></span>
            </div>
            <div className="visual-caption">FINANCIAL CLARITY, WITH CARE</div>
          </div>
        </div>
        <div className="hero-bottom-line" />
      </section>

      <section className="services-section section-wrap" id="services">
        <div className="section-heading">
          <div>
            <div className="eyebrow"><span /> WHAT WE DO</div>
            <h2>Support for your<br /><span>financial next step.</span></h2>
          </div>
          <p>Whether you&apos;re looking for funding, guidance, or a more effective way to recover debt, we&apos;re ready to help.</p>
        </div>
        <div className="services-grid">
          {services.map(({ icon: Icon, title, description }, index) => (
            <article className="service-card" key={title}>
              <div className="service-card-top">
                <span className="service-icon"><Icon size={21} strokeWidth={1.8} /></span>
                <span className="service-number">0{index + 1}</span>
              </div>
              <h3>{title}</h3>
              <p>{description}</p>
              <a href="#contact" aria-label={`Ask us about ${title}`}><ArrowUpRight size={17} /></a>
            </article>
          ))}
        </div>
      </section>

      <section className="approach-section" id="about">
        <div className="approach-inner">
          <div className="approach-copy">
            <div className="eyebrow eyebrow-light"><span /> THE ABINATU APPROACH</div>
            <h2>Good financial support starts with <span>understanding.</span></h2>
            <p>
              Every situation is different. We take a considered, professional
              approach—listening first, then helping you find a practical way forward.
            </p>
            <a className="approach-link" href="#contact">Start a conversation <ArrowRight size={16} /></a>
          </div>
          <div className="values-list">
            {values.map(({ icon: Icon, title, text }) => (
              <article className="value-row" key={title}>
                <span className="value-icon"><Icon size={19} strokeWidth={1.8} /></span>
                <div><h3>{title}</h3><p>{text}</p></div>
                <Check size={17} className="value-check" />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="contact-section section-wrap" id="contact">
        <div className="contact-card">
          <div className="contact-mark" aria-hidden="true">A<span>.</span></div>
          <div className="contact-copy">
            <div className="eyebrow"><span /> LET&apos;S MOVE FORWARD</div>
            <h2>Tell us what you need.</h2>
            <p>Talk to our team about loans, debt recovery, or financial consulting.</p>
          </div>
          <a className="button button-primary contact-button" href="#home">Back to top <ArrowUpRight size={17} /></a>
        </div>
      </section>

      <footer className="site-footer">
        <div className="footer-inner">
          <Brand />
          <p>Fair solutions. Lasting results.</p>
          <small>© {new Date().getFullYear()} Abinatu Ventures. All rights reserved.</small>
        </div>
      </footer>
    </main>
  );
}
