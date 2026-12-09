import React, { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { EnvelopeSimpleIcon } from "@phosphor-icons/react/dist/csr/EnvelopeSimple";
import { PhoneIcon } from "@phosphor-icons/react/dist/csr/Phone";
import { XIcon } from "@phosphor-icons/react/dist/csr/X";
import "@fontsource/manrope/latin-400.css";
import "@fontsource/manrope/latin-500.css";
import "@fontsource/manrope/latin-600.css";
import "@fontsource/manrope/latin-ext-400.css";
import "@fontsource/manrope/latin-ext-500.css";
import "@fontsource/manrope/latin-ext-600.css";
import content from "./content.json";
import "./style.css";
import { useScrollMotion } from "./useScrollMotion";

const contactEmail = "roman.kalous@devbal.com";
const contactPhone = "+420 605 534 011";
const omnidocProduct = "https://omnidoc.devbal.com";

function Label({ children }) {
  return <p className="eyebrow caption-1">{children}</p>;
}

function App() {
  const [menu, setMenu] = useState(false);
  const [showEmail, setShowEmail] = useState(false);
  const [showPhone, setShowPhone] = useState(false);
  const menuButton = useRef(null);
  const mobileNav = useRef(null);
  const servicesGrid = useRef(null);
  const portfolioGrid = useRef(null);
  const teamGrid = useRef(null);

  useScrollMotion(servicesGrid, portfolioGrid, teamGrid);

  useEffect(() => {
    if (menu) mobileNav.current?.querySelector("a")?.focus();
  }, [menu]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        }),
      { threshold: 0.12 },
    );
    document
      .querySelectorAll(".reveal, .word")
      .forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = menu ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menu]);

  const nav = [
    ["services", "Services"],
    ["omnidoc", "omniDoc."],
    ["portfolio", "Our Work"],
    ["team", "Team"],
    ["contact", "Contact"],
  ];

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header className="header">
        <a href="#home" aria-label="DevBalance home" className="brand">
          <img
            src="/assets/img/DB_logotyp_pozitiv_RGB.png"
            width="220"
            height="70"
            alt="DevBalance"
          />
        </a>
        <nav aria-label="Main navigation" className="desktop-nav">
          {nav.map(([id, name]) => (
            <a key={id} href={"#" + id}>
              {name}
            </a>
          ))}
        </nav>
        <a className="button primary" href="#contact">
          <EnvelopeSimpleIcon size={24} aria-hidden="true" />
          <span>Let's talk</span>
        </a>
        <button
          ref={menuButton}
          className={"menu-toggle " + (menu ? "open" : "")}
          aria-label={menu ? "Close navigation" : "Open navigation"}
          aria-expanded={menu}
          aria-controls="mobile-nav"
          onClick={() => setMenu(!menu)}
        >
          <span />
          <span />
        </button>
      </header>

      {menu && (
        <nav
          ref={mobileNav}
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="mobile-nav"
          onKeyDown={(e) => {
            if (e.key === "Tab") {
              const items = [...e.currentTarget.querySelectorAll("a,button")];
              const first = items[0],
                last = items.at(-1);
              if (e.shiftKey && document.activeElement === first) {
                e.preventDefault();
                last.focus();
              } else if (!e.shiftKey && document.activeElement === last) {
                e.preventDefault();
                first.focus();
              }
            }
            if (e.key === "Escape") {
              setMenu(false);
              menuButton.current.focus();
            }
          }}
        >
          {nav.map(([id, name], i) => (
            <a
              style={{ animationDelay: `${i * 60}ms` }}
              key={id}
              href={"#" + id}
              onClick={() => setMenu(false)}
            >
              {name}
            </a>
          ))}
          <button
            className="button"
            onClick={() => {
              setMenu(false);
              menuButton.current.focus();
            }}
          >
            Close menu
          </button>
        </nav>
      )}

      <main id="main" inert={menu || undefined}>
        {/* HERO SECTION */}
        <section id="home" className="hero shell">
          <h1 className="heading-1 reveal">
            {content.hero.headline}
          </h1>
          <p className="hero-description body-3 reveal">
            {content.hero.supporting}
          </p>
          <p className="hero-slogan title-1 reveal">
            <em>{content.hero.slogan}</em>
          </p>
          <div className="hero-cta reveal">
            <a href="#contact" className="button primary">
              {content.hero.cta_primary}
            </a>
            <a href="#services" className="button secondary">
              {content.hero.cta_secondary}
            </a>
          </div>
          <img
            src="/assets/img/devbal-hero-img.png"
            alt=""
            aria-hidden="true"
            className="hero-image"
          />
        </section>

        {/* PHILOSOPHY SECTION */}
        <section className="philosophy shell">
          <div className="section-header">
            <Label>{content.philosophy.heading}</Label>
            <h2 className="heading-2">{content.philosophy.heading}</h2>
          </div>
          <p className="body-3 reveal">
            {content.philosophy.description}
          </p>
          <div className="principles-grid" ref={servicesGrid}>
            {content.philosophy.principles.map((principle, i) => (
              <div key={i} className="principle-card reveal">
                <h3 className="title-1">{principle.title}</h3>
                <p className="body-3">{principle.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* SERVICES SECTION */}
        <section id="services" className="services shell">
          <div className="section-header">
            <Label>What We Do</Label>
            <h2 className="heading-2">Our Services</h2>
          </div>
          <div className="services-grid">
            {content.services.map((service, i) => (
              <div key={i} className="service-card reveal">
                <h3 className="heading-5">{service.title}</h3>
                <p className="service-subtitle body-3">{service.subtitle}</p>
                <p className="body-3">{service.description}</p>
                <ul className="service-areas">
                  {service.areas.slice(0, 4).map((area, j) => (
                    <li key={j} className="caption-2">• {area}</li>
                  ))}
                  {service.areas.length > 4 && (
                    <li className="caption-2">• And more...</li>
                  )}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* HOW WE WORK SECTION */}
        <section className="how-we-work shell">
          <div className="section-header">
            <Label>Our Approach</Label>
            <h2 className="heading-2">How We Work</h2>
          </div>
          <p className="body-3 section-intro">
            We approach each engagement as a flexible partnership. You can engage us at any stage of your AI journey.
          </p>
          <div className="how-we-work-grid">
            {content.how_we_work.map((step, i) => (
              <div key={i} className="how-step reveal">
                <div className="step-number heading-2">{step.number}</div>
                <h3 className="title-1">{step.title}</h3>
                <p className="body-3">{step.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* OMNIDOC SECTION */}
        <section id="omnidoc" className="omnidoc-featured shell">
          <div className="section-header">
            <Label>Featured Product</Label>
          </div>
          <div className="omnidoc-content">
            <div className="omnidoc-text reveal">
              <h2 className="heading-2">{content.omnidoc_featured.heading}</h2>
              <p className="body-3">{content.omnidoc_featured.description}</p>
              <a href={omnidocProduct} className="button primary">
                {content.omnidoc_featured.cta}
              </a>
            </div>
            <img
              src="/assets/img/portfolio/devbal-omniDoc.-logo.png"
              alt="omniDoc. product"
              className="omnidoc-image reveal"
            />
          </div>
        </section>

        {/* PORTFOLIO SECTION */}
        <section id="portfolio" className="portfolio shell">
          <div className="section-header">
            <Label>Success Stories</Label>
            <h2 className="heading-2">Our Work</h2>
          </div>
          <div className="portfolio-grid" ref={portfolioGrid}>
            {content.portfolio.map((item, i) => (
              <article key={i} className="portfolio-item reveal">
                <img src={item.image} alt={item.title} className="portfolio-image" />
                <div className="portfolio-content">
                  <h3 className="heading-5">{item.title}</h3>
                  <div className="portfolio-details">
                    <div>
                      <p className="label caption-1">Challenge</p>
                      <p className="body-3">{item.challenge}</p>
                    </div>
                    <div>
                      <p className="label caption-1">Solution</p>
                      <p className="body-3">{item.solution}</p>
                    </div>
                    <div>
                      <p className="label caption-1">Outcome</p>
                      <p className="body-3">{item.outcome}</p>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* TESTIMONIALS SECTION */}
        <section className="testimonials shell">
          <div className="section-header">
            <Label>What Our Clients Say</Label>
            <h2 className="heading-2">Client Testimonials</h2>
          </div>
          <div className="testimonials-grid">
            {content.testimonials.map((testimonial, i) => (
              <article key={i} className="testimonial-card reveal">
                <img 
                  src={testimonial.image} 
                  alt={testimonial.name}
                  className="testimonial-image"
                />
                <blockquote className="body-3">
                  "{testimonial.text}"
                </blockquote>
                <footer>
                  <p className="title-1">{testimonial.name}</p>
                  <p className="caption-2">{testimonial.role}</p>
                </footer>
              </article>
            ))}
          </div>
        </section>

        {/* TEAM SECTION */}
        <section id="team" className="team shell">
          <div className="section-header">
            <Label>Our Expertise</Label>
            <h2 className="heading-2">Our Team</h2>
          </div>
          <div className="team-grid" ref={teamGrid}>
            {content.team.map((member, i) => (
              <article key={i} className="team-member reveal">
                <img src={member.image} alt={member.name} className="team-image" />
                <h3 className="heading-5">{member.name}</h3>
                <p className="title-1">{member.title}</p>
                <ul className="team-responsibilities">
                  {member.responsibilities.map((resp, j) => (
                    <li key={j} className="caption-2">{resp}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section id="contact" className="contact shell">
          <div className="section-header">
            <h2 className="heading-2">{content.contact.heading}</h2>
            <p className="body-3">{content.contact.description}</p>
            <p className="body-3"><strong>{content.contact.cta}</strong></p>
          </div>
          
          <div className="contact-content">
            <div className="contact-card">
              <h3 className="title-1">{content.contact.primary_contact.name}</h3>
              <p className="title-3">{content.contact.primary_contact.title}</p>
              
              <div className="contact-actions">
                <div className="contact-action">
                  <button 
                    className="button secondary"
                    onClick={() => setShowEmail(!showEmail)}
                    aria-expanded={showEmail}
                  >
                    <EnvelopeSimpleIcon size={24} aria-hidden="true" />
                    <span>Show email</span>
                  </button>
                  {showEmail && (
                    <a href={`mailto:${contactEmail}`} className="contact-link">
                      {contactEmail}
                    </a>
                  )}
                </div>

                <div className="contact-action">
                  <button 
                    className="button secondary"
                    onClick={() => setShowPhone(!showPhone)}
                    aria-expanded={showPhone}
                  >
                    <PhoneIcon size={24} aria-hidden="true" />
                    <span>Show phone</span>
                  </button>
                  {showPhone && (
                    <a href={`tel:${contactPhone}`} className="contact-link">
                      {contactPhone}
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer shell">
        <div className="footer-content">
          <div>
            <p className="title-3">About</p>
            <a href="/">DevBalance</a>
            <a href="#contact">Contact</a>
          </div>
          <div>
            <p className="title-3">Services</p>
            <a href="#services">AI Applications</a>
            <a href="#services">AI Transformation</a>
            <a href="#services">Development Teams</a>
          </div>
          <div>
            <p className="title-3">Products</p>
            <a href={omnidocProduct}>omniDoc.</a>
            <a href="/omniDoc.html">Product Page</a>
          </div>
          <div>
            <p className="title-3">Resources</p>
            <a href="/omniDoc-how-to-FE-EN.html">omniDoc. Guide</a>
          </div>
          <div>
            <p className="title-3">Follow us</p>
            <a href="https://www.linkedin.com/company/devbalance/" rel="noopener noreferrer">LinkedIn</a>
            <a href="https://github.com/DevBalance/" rel="noopener noreferrer">GitHub</a>
          </div>
        </div>
        <div className="footer-bottom caption-2">
          <span>{content.footer.copyright}</span>
          <span>{content.footer.slogan}</span>
        </div>
      </footer>
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);
