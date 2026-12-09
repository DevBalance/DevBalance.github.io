import React, { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { EnvelopeSimpleIcon } from "@phosphor-icons/react/dist/csr/EnvelopeSimple";
import { UsersThreeIcon } from "@phosphor-icons/react/dist/csr/UsersThree";
import { CompassIcon } from "@phosphor-icons/react/dist/csr/Compass";

import { CodeIcon } from "@phosphor-icons/react/dist/csr/Code";
import { ContactDetails } from "./ContactDetails";
import "@fontsource/manrope/latin-400.css";
import "@fontsource/manrope/latin-500.css";
import "@fontsource/manrope/latin-600.css";
import "@fontsource/manrope/latin-ext-400.css";
import "@fontsource/manrope/latin-ext-500.css";
import "@fontsource/manrope/latin-ext-600.css";
import content from "./content.json";
import "./style.css";
import { useScrollMotion } from "./useScrollMotion";

const sales = "#contact";
const demo = "#contact";
const product = "https://omnidoc.devbal.com";
const shots = [
  {
    src: "workspace",
    title: "Your workspace",
    en: "Ask a focused question",
    description:
      "omniDoc. workspace showing a question and an answer about court judgments.",
    width: 2466,
    height: 1353,
  },
  {
    src: "answers",
    title: "Answer with sources",
    en: "Check the evidence",
    description:
      "omniDoc. answer with references and highlighted passages in the source document.",
    width: 2464,
    height: 1357,
  },
  {
    src: "search",
    title: "Document search",
    en: "Explore relevant documents",
    description:
      "omniDoc. document search with matching results and highlighted source text.",
    width: 2547,
    height: 1332,
  },
];
function Copy({ paragraphs }) {
  return paragraphs.map((p, i) => (
    <div className="copy" key={i}>
      {p.text && <p>{p.text}</p>}
    </div>
  ));
}
function Label({ children }) {
  return <p className="eyebrow caption-1">{children}</p>;
}
function OmniDocSymbol() {
  return (
    <img
      className="omnidoc-symbol"
      src="/assets/img/omnidoc-symbol.png"
      width="144"
      height="138"
      alt=""
      aria-hidden="true"
    />
  );
}
function App() {
  const [menu, setMenu] = useState(false);
  const [shot, setShot] = useState(0);
  const menuButton = useRef(null);
  const mobileNav = useRef(null);
  const productSection = useRef(null);
  const teamGrid = useRef(null);
  const referencesGrid = useRef(null);
  const servicesGrid = useRef(null);
  useScrollMotion(productSection, teamGrid, referencesGrid, servicesGrid);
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
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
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
    ["omnidoc", "Products"],
    ["team", "Team"],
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
        <a className="button sales" href={sales}>
          <EnvelopeSimpleIcon size={24} aria-hidden="true" />
          <span>Let's Talk</span>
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
          <a href={demo}>Request a demo</a>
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
        <section id="home" className="hero shell">
          <h1 className="heading-1">
            Your partner
            <br />
            for <span>AI.</span>
          </h1>
          <p className="hero-translation title-1">
            AI Applications
            <br />
            AI Transformation Advisory.
          </p>
          <p className="hero-description body-3">
            We help you identify where AI creates real value for you, build the
            right solutions and navigate transformation — balancing human
            expertise with the capabilities of artificial intelligence.
          </p>
          <a className="button primary" href={sales}>
            Let's Talk
          </a>
          <p className="hero-note caption-2">
            <em>Development with a sense of balance.</em>
          </p>
        </section>
        <section className="shell section">
          <Label>What we do</Label>
          <div
            id="services"
            ref={servicesGrid}
            className="services-grid relative"
          >
            {content.services.map((s, i) => {
              const Icon = [CodeIcon, CompassIcon, UsersThreeIcon][i];
              return (
                <article
                  key={s.title}
                  className="service origin-center motion-safe:[transform:scale(var(--service-scale,1))]"
                >
                  <Icon size={40} weight="light" aria-hidden="true" />
                  <h3 className="heading-5">{s.title}</h3>
                  <p className="title-3">{s.subtitle}</p>
                  <Copy paragraphs={s.paragraphs} />
                  <ul className="service-benefits">
                    {s.benefits.map((benefit) => (
                      <li key={benefit}>{benefit}</li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </section>
        <section className="testimonials section">
          <div className="shell">
            <Label>Client testimonials</Label>
            <h2 className="heading-2">
              What our clients
              <br />
              say about working with us.
            </h2>
            <div ref={referencesGrid} className="quote-grid relative isolate">
              {content.testimonials.map((t, index) => (
                <figure
                  key={t.name}
                  style={{ "--quote-layer": index === 1 ? 3 : 1 }}
                  className="relative z-[var(--quote-layer)] bg-[var(--quote-surface)] motion-safe:[transform:translate3d(var(--quote-x,0px),var(--quote-y,0px),0)]"
                >
                  <span className="quote-mark" aria-hidden="true">
                    “
                  </span>
                  <blockquote>
                    <Copy paragraphs={t.paragraphs} />
                  </blockquote>
                  <figcaption>
                    <img
                      src={"/" + t.image}
                      width="84"
                      height="84"
                      loading="lazy"
                      alt=""
                    />
                    <div>
                      <p className="title-3">{t.name}</p>
                      <p className="caption-2">{t.role}</p>
                    </div>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
        <section ref={productSection} className="shell product-section">
          <Label>Featured products</Label>
          <div className="section-head">
            <div>
              <h2 className="product-title">
                omniDoc<span>.</span>
              </h2>
            </div>
            <div className="product-intro">
              <p className="title-1">
                Stop searching, start asking
              </p>
              <div className="actions">
                <a href={demo} className="button primary">
                  Request a demo
                </a>
                <a href={product} className="text-link">
                  omnidoc.devbal.com
                </a>
              </div>
            </div>
          </div>
          <div
            id="omnidoc"
            className="product-stage origin-top motion-safe:[transform:scale(var(--product-scale,1))]"
          >
            <div className="stage-bar">
              <span className="caption-1">
                <OmniDocSymbol />
                <strong>omniDoc.</strong> / {shots[shot].title}
              </span>
            </div>
            <img
              className="product-screenshot"
              key={shot}
              src={"/screenshots/" + shots[shot].src + "-en.png"}
              alt={shots[shot].description}
              width={shots[shot].width}
              height={shots[shot].height}
              loading="lazy"
            />
          </div>
          <div
            className="shot-tabs"
            role="group"
            aria-label="Product screenshots"
          >
            {shots.map((s, i) => (
              <button
                key={s.src}
                aria-pressed={shot === i}
                className={shot === i ? "selected" : ""}
                onClick={() => setShot(i)}
              >
                <span className="title-3">{s.title}</span>
                <span className="caption-2" lang="en">
                  {s.en}
                </span>
              </button>
            ))}
          </div>
          <div className="product-links">
            <a href="/omniDoc.html">
              Discover <strong>omniDoc.</strong>
            </a>
            <a href="/omniDoc-how-to-FE-EN.html">Read the guide</a>
          </div>
        </section>
        <section className="shell section">
          <Label>Our team</Label>
          <h2 className="heading-2">
            The people
            <br />
            working with you.
          </h2>
          <div id="team" ref={teamGrid} className="team-grid relative isolate">
            {content.team.map((t, index) => (
              <article
                key={t.name}
                style={{ "--card-layer": content.team.length - index }}
                className="relative z-[var(--card-layer)] bg-white motion-safe:[transform:translate3d(var(--team-x,0px),var(--team-y,0px),0)] focus-within:z-10"
              >
                <img
                  src={"/" + t.image}
                  width="600"
                  height="600"
                  loading="lazy"
                  alt={t.name}
                />
                <div className="team-title">
                  <h3 className="heading-5">{t.name}</h3>
                  {t.linkedin && (
                    <a
                      href={t.linkedin}
                      aria-label={`${t.name} on LinkedIn`}
                      className="linkedin"
                    >
                      in
                    </a>
                  )}
                </div>
                <p className="caption-1 role">{t.role}</p>
                <Copy paragraphs={t.paragraphs} />
              </article>
            ))}
          </div>
        </section>
        <section id="contact" className="contact shell">
          <EnvelopeSimpleIcon size={64} weight="light" aria-hidden="true" />
          <Label>Let's Talk</Label>
          <h2 className="heading-2">Ready to put AI into production?</h2>
          <div className="h-7" aria-hidden="true" />
          <div className="role h-5" aria-hidden="true" />
          <ContactDetails />
        </section>
      </main>
      <footer className="shell" inert={menu || undefined}>
        <div className="footer-grid">
          <div>
            <img
              src="/assets/img/DB_logotyp_pozitiv_RGB.png"
              width="200"
              height="64"
              alt="DevBalance"
            />
            <p>
              DevBalance s.r.o.
              <br />
              Dukelská 45, 34401 Domažlice
              <br />
              Company ID: 22445960 · VAT ID: CZ22445960
            </p>
          </div>
          <div>
            <p className="title-3">Content</p>
            <a href="#home">Home</a>
            <a href="#contact">Contact</a>
          </div>
          <div>
            <p className="title-3">
              <strong>omniDoc.</strong>
            </p>
            <a href={product}>Open omniDoc.</a>
            <a href={demo}>Request a demo</a>
            <a href="/omniDoc-how-to-FE-EN.html">Product guide</a>
          </div>
          <div>
            <p className="title-3">Follow us</p>
            <a href="https://www.linkedin.com/company/devbalance/">LinkedIn</a>
            <a href="https://github.com/DevBalance/">GitHub</a>
          </div>
        </div>
        <div className="footer-bottom caption-2">
          <span>© DevBalance s.r.o. All rights reserved.</span>
          <span>Development with a sense of balance.</span>
        </div>
      </footer>
    </>
  );
}
createRoot(document.getElementById("root")).render(<App />);
